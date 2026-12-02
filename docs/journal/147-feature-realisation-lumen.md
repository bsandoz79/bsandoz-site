# Lumen, detailing fictif, dans les réalisations

Branche `feature/realisation-lumen` · 2026-12-02

## Ce qui a été fait
- Nouvelle fiche « Lumen » (site fictif, badge « Exemple », métier « Artisans et services ») avec huit captures 1 280 × 720 :
  - site : accueil, services en onglets, véhicule à points, formules, créneaux avec la route comptée ;
  - espace pro : journée, planning de la semaine avec la route, demandes.
- Lien « Voir le site fictif » vers https://detailling-auto.demo.bsandoz.fr (le sous-domaine s'écrit avec deux « l »).

## À quoi ça sert
Montrer aux artisans qui se déplacent (laveurs, dépanneurs, coiffeurs à domicile…) un site qui réserve seul, en comptant
le temps de route, et l'espace pro commun qui va avec.

## Comment l’utiliser
Page `/realisations/lumen`, ou filtre « Artisans et services » de `/realisations`.

## Tests
- **fonctionnels** : la fiche apparaît dans « Tout », « Sites web » et « Artisans et services » avec le badge « Exemple » ;
  sa page dit « Site fictif » et pointe vers le bon sous-domaine ; le plan du site contient `/realisations/lumen`.
Lancer : `npm run test -w front`, `npm run lint`, `npm run build`

## Fichiers principaux
- `front/src/data/realisations.ts`, `realisationsIds.ts`, `secteurs.ts`
- `front/src/assets/realisations/lumen/*.webp`

## Reste ouvert
Rien.
