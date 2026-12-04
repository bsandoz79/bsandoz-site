import { questionsFaq } from './faq';
import { pages } from './pages';
import { INDEXNOW_CLE, cheminsIndexables, pagesNonIndexees, genererSitemap, jsonLdEntreprise, jsonLdOffres, jsonLdFaq, requeteIndexNow, robotsTxt, urlComplete } from './seo';

describe('SEO', () => {
  it('construit les adresses complètes', () => {
    expect(urlComplete('/')).toBe('https://bsandoz.fr/');
    expect(urlComplete('/devis')).toBe('https://bsandoz.fr/devis');
  });

  it('publie toutes les pages publiques, pas celles de l’espace client', () => {
    const chemins = cheminsIndexables();
    expect(chemins).toContain('/');
    expect(chemins).toContain(pages.mentionsLegales.path);
    expect(chemins).toContain(pages.rendezVous.path);
    expect(chemins.filter((c) => c.startsWith('/mon-espace'))).toEqual([]);
    // Pages publiques, plus une page par réalisation.
    expect(chemins).toHaveLength(Object.keys(pages).length - pagesNonIndexees.length + 12);
    expect(chemins).toContain('/realisations/alterno');
    expect(chemins).toContain('/realisations/choptonchargeur');
    expect(chemins).toContain('/realisations/cadeaux');
    expect(chemins).toContain('/realisations/ordv');
    expect(chemins).toContain('/realisations/crocs');
    expect(chemins).toContain('/realisations/couvreur');
    expect(chemins).toContain('/realisations/garage');
    expect(chemins).toContain('/realisations/lumen');
    expect(chemins).toContain('/realisations/avocat');
    expect(chemins).toContain('/realisations/architecte');
  });

  it('demande aux robots de ne pas visiter l’espace client', () => {
    expect(robotsTxt()).toContain('Disallow: /mon-espace');
    expect(robotsTxt()).toContain('Disallow: /admin');
  });

  it('génère un sitemap valide', () => {
    const xml = genererSitemap(['/', '/devis']);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain('<url><loc>https://bsandoz.fr/devis</loc></url>');
    expect(new DOMParser().parseFromString(xml, 'application/xml').querySelector('parsererror')).toBeNull();
  });

  it('indique le sitemap dans robots.txt', () => {
    expect(robotsTxt()).toContain('Sitemap: https://bsandoz.fr/sitemap.xml');
  });

  it('décrit l’entreprise avec son adresse et son téléphone, sans inventer de note', () => {
    const entreprise = jsonLdEntreprise();
    expect(entreprise).toMatchObject({ '@type': 'ProfessionalService', email: 'contact@bsandoz.fr', telephone: '07 69 28 78 37' });
    expect(entreprise.address).toEqual({
      '@type': 'PostalAddress',
      streetAddress: '319 rue de Rouen',
      postalCode: '80000',
      addressLocality: 'Amiens',
      addressRegion: 'Somme',
      addressCountry: 'FR',
    });
    expect(entreprise).not.toHaveProperty('aggregateRating');
  });

  it('reprend chaque question de la FAQ', () => {
    const faq = jsonLdFaq(questionsFaq);
    expect(faq.mainEntity).toHaveLength(questionsFaq.length);
    expect(faq.mainEntity[0].acceptedAnswer.text).toContain('1 à 2 semaines');
  });

  it('prépare l’annonce IndexNow : clé valide, servie sur le site, toutes les pages du sitemap', () => {
    expect(INDEXNOW_CLE).toMatch(/^[a-f0-9]{32}$/);
    const r = requeteIndexNow();
    expect(r.host).toBe('bsandoz.fr');
    expect(r.keyLocation).toBe(`https://bsandoz.fr/${INDEXNOW_CLE}.txt`);
    expect(r.urlList).toEqual(cheminsIndexables().map(urlComplete));
    expect(r.urlList.some((u) => u.includes('/mon-espace'))).toBe(false);
  });

  it('relie le site au portfolio et aux réseaux sociaux (sameAs)', () => {
    expect(jsonLdEntreprise().sameAs).toEqual(['https://portfolio.bsandoz.fr', 'https://www.instagram.com/bsandoz_/', 'https://www.facebook.com/bsandoz']);
  });

  it('vise « site internet » et « site vitrine » à Amiens dans le titre et la description de l’accueil', () => {
    expect(pages.accueil.title).toMatch(/site internet.*site vitrine.*Amiens/i);
    expect(pages.accueil.description).toContain('Amiens');
    expect(pages.accueil.description).toContain('site vitrine');
    expect(pages.accueil.description.length).toBeLessThanOrEqual(160);
  });

  it('décrit les trois formules et leur prix de départ (OfferCatalog), reliés à l’entreprise', () => {
    const offres = jsonLdOffres();
    expect(offres.itemListElement.map((o) => o.name)).toEqual(['Site Vitrine', 'Site Vitrine+', 'Site Fonctionnel']);
    expect(offres.itemListElement[0].priceSpecification).toEqual({ '@type': 'PriceSpecification', minPrice: 99, priceCurrency: 'EUR' });
    const entreprise = jsonLdEntreprise();
    expect(entreprise.hasOfferCatalog).toEqual(offres);
    expect(entreprise.priceRange).toBe('À partir de 99 €');
    expect(entreprise['@id']).toBe('https://bsandoz.fr/#entreprise');
  });
});
