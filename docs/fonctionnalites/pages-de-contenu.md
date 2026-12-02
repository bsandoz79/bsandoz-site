# Pages de contenu

## À quoi ça sert
Présenter l'offre et rassurer : accueil, quatre pages métier, réalisations, à propos, FAQ, informatique sur place, pages légales.

## Schéma
```mermaid
flowchart LR
  subgraph data["src/data/"]
    accueil[accueil.ts]
    metiers[metiers.ts]
    real[realisations.ts]
    apropos[apropos.ts]
    faq[faq.ts]
    info[informatique.ts]
    legal[legal.ts]
  end
  accueil --> Home["pages/Home<br/>(une section = un composant)"]
  real --> Home
  metiers --> Metier["pages/Metier (id)"]
  real --> Metier
  real --> Realisations["pages/Realisations"]
  apropos --> APropos["pages/APropos"]
  faq --> Faq["pages/Home/sections/Faq<br/>(section faq de l'accueil)"]
  info --> Informatique["pages/Informatique"]
  legal --> Legal["pages/Legal (id)"]
```

## Comment l'appeler
| Page | Adresse | Composant | Contenus |
| --- | --- | --- | --- |
| Accueil | `/` | `pages/Home` (sections dans `sections/`) | `data/accueil.ts` |
| Métiers | `/site-artisan`, `/site-ecommerce`, `/site-restaurant`, `/site-independant` | `<Metier id="artisan" />` | `data/metiers.ts` |
| Réalisations | `/realisations#<id>` | `pages/Realisations` | `data/realisations.ts` |
| À propos | `/a-propos` | `pages/APropos` | `data/apropos.ts` |
| FAQ | `/#faq` (l'ancienne adresse `/faq` y redirige) | `pages/Home/sections/Faq` (bloc `Accordion`) | `data/faq.ts` (`questionsFaq`, `faqAccueil`) |
| Informatique | `/informatique` | `pages/Informatique` | `data/informatique.ts` |
| Légal | `/mentions-legales`, `/cgv`, `/confidentialite` | `<Legal id="cgv" />` | `data/legal.ts` |

## Règles de contenu
- Rien d'inventé : avis, chiffres, résultats, parcours, captures restent en `[à compléter]`.
- Les prix et délais affichés (FAQ, CGV, métiers) sont lus dans `data/offres.ts`.

## Réutilisable ?
Les pages sont propres au site ; les blocs utilisés (`Card`, `SectionTitle`, `Reveal`, `Accordion`, `RotatingWords`, `Marquee`…) sont réutilisables, et `pages/Metier` / `pages/Legal` sont déjà des gabarits paramétrés.

## Tests
- **fonctionnels** : `Home.test.tsx`, `Metier.test.tsx`, `Realisations.test.tsx`, `APropos.test.tsx`, `Informatique.test.tsx`, `Legal.test.tsx`.

## Réalisations
`/realisations` liste les projets en cartes (`components/RealisationCard`, couverture = première capture). Chaque carte mène à `/realisations/<projet>` (`pages/Realisation`), qui n'affiche que ce projet. Données : `data/realisations.ts` (captures WebP dans `src/assets/realisations/`), identifiants pour le plan du site : `data/realisationsIds.ts`. Projets, dans l'ordre : Croc's, Christophe Poix Moto, démo detailing (Perfect Clean), les sites fictifs couvreur, avocat et architecte, Cadeaux, Shop ton chargeur, O'RDV, Alterno.

## FAQ sur l'accueil
La FAQ est une section de l'accueil, juste avant la carte des zones (`id="faq"`). La fin de l'accueil est : Questions fréquentes → Carte → Formulaire de contact, pour que la page se termine par l'action ; le pied de page n'y répète pas son appel « Un projet en tête ? ». Elle montre 3 questions, puis 3 de plus à chaque clic sur « Voir plus de questions (n restantes) ». Après chaque clic, le focus clavier passe à la première nouvelle question. Le lien « Questions fréquentes » du pied de page mène à `/#faq` (`lienFaq`). L'ancienne adresse `/faq` y redirige, ce qui garde valables les liens déjà partagés. Elle est retirée du plan du site. Les données structurées FAQPage sont maintenant sur l'accueil. Le nombre de questions par paquet se règle dans `faqAccueil.parPaquet`.

Tests : dans `Home.test.tsx` (« Questions fréquentes ») :
- place de la section et ancre ;
- 3 questions, puis 3 de plus, et le focus ;
- réponse dépliée ;
- redirection de `/faq`.

## Carte des zones et position
**Ce que montre la carte.** La section « Je me déplace chez vous » (`components/CarteZones`) trace des cercles de 50 km sans frais autour d'Amiens et d'Abbeville (`data/zones.ts`). On peut choisir une ville : la carte zoome dessus. Leaflet et les tuiles OpenStreetMap se chargent quand on approche de la carte, sauf si les services tiers ont été refusés (voir [navigation.md](navigation.md)).

**Quand la position est demandée.** `usePosition` la demande une seule fois, quand la carte est visible à 40 %. Jamais au chargement de la page.

**Ce qui s'affiche ensuite.**
- **Position donnée** :
  - `situer()` trouve la ville la plus proche ;
  - `placerPosition()` pose le point « Vous êtes ici » et cadre la carte sur ce point et sur la zone ;
  - le message dit « dans ma zone, à 15 km d'Amiens » ou, hors zone, donne le montant des frais kilométriques (dus même si le projet ne se fait pas).
- **Position refusée** :
  - la carte reste normale, avec un bouton discret « Me situer sur la carte » ;
  - si le navigateur bloque encore après une nouvelle demande, une phrase explique comment réautoriser la position.
- **Navigateur sans géolocalisation** : pas de bouton.

**Vie privée.** La position ne quitte jamais le navigateur.

**Code partagé.** La distance (`data/distance.ts`, formule de haversine) est commune avec la page Rendez-vous.

```mermaid
flowchart TB
  defil["Défilement"] -- "300 px avant" --> charge["import carteLeaflet<br/>creerCarte()"]
  defil -- "carte visible à 40 %" --> demande["usePosition<br/>navigator.geolocation"]
  demande -- "acceptée" --> situer["data/zones.ts : situer()<br/>ville la plus proche, km"]
  situer --> point["placerPosition()<br/>point + cadrage"]
  situer --> msg["Message : dans la zone / frais kilométriques"]
  demande -- "refusée" --> bouton["Bouton « Me situer sur la carte »"]
  bouton --> demande
```

Tests : `CarteZones.test.tsx` (géolocalisation et observateurs simulés) :
- la position est demandée seulement à l'apparition de la carte ;
- dans la zone et hors zone ;
- refus, nouvelle demande, puis navigateur qui bloque ;
- pas de géolocalisation ;
- élision « d'Amiens / de Beauvais ».

## Frais kilométriques
Ils sont calculés dans `data/zones.ts`, par les mêmes fonctions pour la carte, la page Rendez-vous et les CGV :
- `kmFactures(km)` : les kilomètres au-delà de 50, comptés depuis la base la plus proche (Amiens ou Abbeville, à vol d'oiseau), **aller et retour**. Exemple : 100 km de distance donnent 50 km en plus, soit 100 km facturés ;
- `fraisKilometriques(km)` : `kmFactures × COUT_KM`, arrondi au centime ;
- `COUT_KM` : `PRIX_GAZOLE_LITRE` (2,50 €) × `CONSOMMATION_L_100KM` (7,5) / 100, soit 0,1875 € par km.
- `detailCalcul(km)` et `origineCoutKm()` : le calcul en clair, affiché en petit sous le message de la carte et de la page Rendez-vous.

Ces frais restent dus même si aucun devis n'est accepté après le déplacement (CGV, section « Déplacements »).

La page Rendez-vous accepte donc toute adresse trouvée :
- dans la zone, elle annonce « je me déplace gratuitement » ;
- au-delà, elle annonce les km facturés et le montant.

## Photo en rideau
`components/Rideau` entoure la photo de Baptiste sur la page À propos. La première fois que la photo est visible à 35 %, il ajoute `anim-rideau--ouvert` : deux panneaux aux couleurs du site s'écartent vers les côtés en 1 s, et la photo se pose avec un léger zoom. L'effet n'a lieu qu'une fois. Si l'animation est réduite, il n'y a pas de panneaux ; sans IntersectionObserver, la photo est visible tout de suite. Tests : `Rideau.test.tsx`.

## Parcours de la page À propos
Texte dans `aPropos.parcours.paragraphes` (`data/apropos.ts`), un paragraphe par entrée, tiré du portfolio. Ce qui vise un recruteur (recherche d'alternance) n'y figure pas. Tests : `APropos.test.tsx`.

## Accueil : un site que le client modifie lui-même
L'accueil s'appuie sur une idée : une fois livré, le site appartient au client et il le modifie sans coder (édition par bloc, voir `back-office.md`). Les textes ne promettent que ce qui marche : textes, photos et prix. Ajouter une page ou changer le menu reste du ressort de Baptiste, et la page le dit.

Sections, dans l'ordre (`pages/Home/Home.tsx`, données dans `data/accueil.ts`) :
1. `Hero` : promesse, prix de départ d'un site, « Demander un devis », réalisations, rendez-vous.
2. `Metiers` (`metiers`) : question, puis une bande `Marquee` de métiers.
3. `Autonomie` (`autonomie`) : ce que le client change seul.
4. `Realisations` (`realisationsSection`) : les projets de `data/realisations.ts` dans le bloc `Showcase`, sur toute la largeur.
5. `Methode` (`methode` : quatre étapes, chacune avec sa durée `duree` ; 30 jours d’ajustements dans la dernière).
   Puis `Comparatif` (`comparatif` : plateforme à abonnement, moi, agence web ; tableau qui devient une liste sur téléphone).
6. FAQ, carte des zones, contact rapide.

Chaque section est un bloc modifiable (`accueil.metiers`, `accueil.autonomie`, `accueil.comparatif`…).

```mermaid
flowchart TB
  data["data/accueil.ts"] --> hero["Hero"]
  data --> metiers["Metiers<br/>(Marquee)"]
  data --> auto["Autonomie"]
  real["data/realisations.ts"] --> vitrine["Realisations<br/>(Showcase)"]
  data --> methode["Methode"]
  data --> comparatif["Comparatif"]
  contact["data/contact.ts"] --> formulaire["ContactRapide<br/>(devis ou maquette)"]
  hero --> devis["/devis"]
  vitrine --> projet["/realisations/…"]
```

Tests : `Home.test.tsx` (ordre des sections, bande, autonomie, 3 réalisations, comparatif, un seul formulaire) et `Showcase.test.tsx`.

## Prix unique (2026-11-07)
- **Haut de l'accueil** : « Sites à partir de 99 €. Le prix exact dans votre devis, sous 24 h. » (le plus petit prix des formules).
- **Les tarifs** (accueil, juste après « Trois façons d'avoir un site ») : les trois formules en cartes cliquables (Vitrine dès 99 €, Vitrine+ dès 389 €, Fonctionnel dès 989 €), chacune vers `/devis?formule=…` (formule et prix pré-remplis dans « Votre projet ») ; la page en plus (+ 50 €) ; « Payable en 3 ou 4 fois sans frais » mis en avant, puis les moyens de paiement, chacun cliquable vers son site officiel.
- **FAQ** : plus aucun montant. Délais en mots, et textes ou logo « indiqués dans le devis ».
- **Pages métier** : les fonctions sans leur prix.
- **Pourquoi moi** : « Un devis clair » remplace « Des prix affichés ».

Parcours de la page À propos, mis à jour le 2026-11-07 : trois saisons en snack-bar et huit mois chez McDonald’s, en parallèle des études.

## Exemples d'outils dans la vitrine (2026-11-07)
`data/exemples.ts` (`exemplesOutils`) : quatre maquettes d'entreprises fictives, affichées après les réalisations dans le `Showcase` de l'accueil :
- stocks et DLC ;
- carte par QR code ;
- suivi des clients ;
- galerie de photographe.

Chacune utilise `RealisationCard` avec `exemple: true`, qui ajoute le badge « Exemple » sur l'image (et « Exemple · » lu par les lecteurs d'écran). Leur lien mène au devis. Les images sont dans `assets/exemples/`, en 1 280 × 720 WebP. Leur source est `docs/exemples/maquettes-outils.html` : ouvrir le fichier dans Chrome, capturer chaque `section` en 1 280 × 720 avec une fenêtre assez haute, puis convertir en WebP. Elles ne sont jamais présentées comme des clients. Tests : `Home.test.tsx`.

## Réalisation « Perfect Clean » (2026-11-16)
La fiche `demo-detailing` (`data/realisations.ts`) est complète : six captures (`assets/realisations/demo-detailing/`, 1 280 × 720 WebP) et le lien vers https://demo.bsandoz.fr. Ses textes viennent de la documentation du projet `bsandoz-booking`. Les captures ont été prises sur la démo servie en local, car la protection d'o2switch bloque les captures automatiques du site en ligne (erreur 429). Plus aucune réalisation n'a de « [à compléter] » : l'aperçu provisoire des cartes reste testé avec une réalisation fictive (`RealisationCard.test.tsx`).

Mise à jour du 2026-11-16 (soir) : neuf captures (ajout des abonnements, de l'espace pro et de l'encaissement par QR code) et fonctionnalités complétées d'après la démo actuelle.

## Filtre par métier (page Réalisations)
`data/secteurs.ts` : `secteurs` (choix), `secteurDe` (métier de chaque réalisation et exemple), `cartesRealisations(type, secteur)`. Paramètres d'adresse `type` et `metier`.

## Page restaurant
`exempleRestaurant: true` (`data/metiers.ts`) remplace l'aperçu générique par `ExempleRestaurant` (carte d'un kebab fictif sur téléphone, `data/restaurant.ts`) et ajoute les points du restaurateur.

## Pages métier (11)
`data/metiers.ts` (`pagesMetier`, dont `pagesPersonas`) : artisan (services à domicile), bâtiment, beauté, commerce, restaurant, santé (`independant`), professions libérales, cours, gîtes, associations, événementiel. Chaque page : `pages.ts` (adresse, titre, promesse), une catégorie `MetierId` (`offres.ts` : fonctions proposées ; `apercu.ts` : entreprise fictive ; `metiersConnus.ts` : métiers rangés dedans), une route (`app/routes.tsx`) et un lien de pied de page (`navigation.ts`).

## Réalisation « Croc's » (2026-11-24)
La fiche `crocs` (`data/realisations.ts`, métier « Commerce et restauration ») présente le site du snack, sans lien tant que la démo est privée. Six captures (`assets/realisations/crocs/`) prises sur `apps/crocs/front` de bsandoz-booking servi en local ; pour le mode modification et l'espace du patron, la session est simulée dans le navigateur au moment de la capture. Les captures d'O'RDV (site en ligne, sans les comptes de test) et de Shop ton chargeur (site local) ont été refaites le même jour après leurs changements de design.

## Sites fictifs (2026-11-28)
Un site fictif (entreprise imaginaire, faite pour montrer un métier) est une réalisation comme les autres, avec `exemple: true` dans `data/realisations.ts` :
- sa carte porte le badge « Exemple » (`components/RealisationCard`) ;
- sa page affiche `pageRealisations.fictif` sous le résumé (`pages/Realisation`, classe `.fictif`).

Fiches actuelles : `lumen`, `garage`, `couvreur`, `avocat`, `architecte` ; leurs captures 1 280 × 720 viennent des sites construits en local (`apps/couvreur/front` et `apps/avocat/front` de bsandoz-booking, `architecte-demo`).

Pour en ajouter un :
1. ajouter son identifiant dans `realisationsIds.ts` ;
2. ajouter sa fiche avec `exemple: true` dans `realisations.ts` ;
3. lui donner un métier dans `secteurs.ts` ;
4. mettre ses captures dans `assets/realisations/<id>/`.

Perfect Clean reste une « démo » sans badge, car l'accueil montre les trois premières réalisations sans aucun « Exemple ».

```mermaid
flowchart LR
  donnees["data/realisations.ts<br/>exemple: true"] --> carte["RealisationCard<br/>badge « Exemple »"]
  donnees --> page["/realisations/&lt;id&gt;<br/>mention « Site fictif »"]
  secteurs["data/secteurs.ts<br/>métier"] --> filtre["Filtre par métier"]
  carte --> page
```
