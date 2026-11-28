# Garage fictif dans les réalisations

Branche `feature/realisation-garage` · 2026-11-28

## Ce qui a été fait
Le site fictif de garage haut de gamme (« Maison Sandoz », `apps/garage/front` de bsandoz-booking) rejoint les réalisations, comme les autres sites fictifs :
- `/realisations/garage`, marqué « Exemple », métier « Artisans et services » ;
- contexte, besoin, solution, six fonctionnalités ;
- six captures 1 280 × 720 prises sur le site construit en local. Pour la capture des créneaux, les étapes du rendez-vous sont remplies automatiquement dans le navigateur.

## Tests
- **fonctionnels** : compteurs de la page Réalisations (11 projets, 8 sites web, 4 en « Artisans et services »), mention « Site fictif » sur la page du garage.
- **unitaires** : plan du site (une page de plus).
Lancer : `npm run test -w front`, `npm run lint`, `npm run build`

## Fichiers principaux
- `front/src/data/realisations.ts`, `realisationsIds.ts`, `secteurs.ts`
- `front/src/assets/realisations/garage/`

## Reste ouvert
- Lien « Voir le site fictif » vers https://garage.demo.bsandoz.fr, dès que le sous-domaine est créé et le site envoyé.
