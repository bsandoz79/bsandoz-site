# Référencement local à Amiens

Branche `claude/project-thread-cozcwu` · 2026-12-04

## Ce qui a été fait
- Titre de l'accueil : « Création de site internet et site vitrine à Amiens – Baptiste Sandoz » ; description : « … site vitrine à Amiens (Somme), dès 99 € … » (153 caractères).
- Données structurées de l'entreprise (`ProfessionalService`) : `@id`, `image`, `priceRange`, `knowsAbout` et `hasOfferCatalog` (les trois formules et leur prix de départ, tirés de `data/offres.ts`).
- Page d'accueil lisible sans JavaScript : nouvelle section « Les tarifs » (Site Vitrine, Vitrine+, Fonctionnel, prix et délai).

## À quoi ça sert
Viser les recherches « site internet Amiens », « site vitrine Amiens », « création site Amiens » : Google lit le titre, la description, le texte et les données structurées. L'audit a montré que le reste était déjà en place (H1 avec Amiens, adresse, sitemap, robots.txt, pages sans JavaScript, fil d'Ariane).

## Comment l’utiliser
Rien à faire : tout est généré au build. Après la mise en ligne, envoyer `https://bsandoz.fr/sitemap.xml` dans Google Search Console et tester l'accueil dans l'outil « Résultats enrichis » de Google.

## Tests
- **unitaires** : `data/seo.test.ts` (titre et description de l'accueil, OfferCatalog et prix de départ, `@id`), `seo/prerendu.test.ts` (formules et prix dans la page sans JavaScript).
Lancer : `npm run lint`, `npm run test`, `npm run build`

## Fichiers principaux
- `front/src/data/pages.ts`, `front/src/data/seo.ts`, `front/src/seo/prerendu.ts`

## Reste ouvert
Fiche Google Business Profile à Amiens, Google Search Console, premiers avis clients, annuaires locaux (à faire par Baptiste).
