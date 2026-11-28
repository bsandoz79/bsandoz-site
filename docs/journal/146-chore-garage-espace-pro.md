# Garage : lien et espace pro

Branche `chore/garage-espace-pro` · 2026-11-28

## Ce qui a été fait
- Le garage fictif est en ligne sur https://garage.demo.bsandoz.fr. Sa fiche a maintenant le bouton « Voir le site fictif ».
- Le garage a reçu un espace pro de démonstration, qui fonctionne en mémoire : rien n'est enregistré et un rechargement remet tout à zéro. Sur la fiche :
  - deux captures de cet espace (tableau de bord, planning) ;
  - deux fonctionnalités en plus ;
  - un résumé mis à jour.

## Tests
- **fonctionnels** : lien « Voir le site fictif » sur les quatre sites fictifs, dont le garage.
Lancer : `npm run test -w front`, `npm run lint`, `npm run build`

## Fichiers principaux
- `front/src/data/realisations.ts`
- `front/src/assets/realisations/garage/pro-tableau.webp`, `pro-planning.webp`

## Reste ouvert
Rien.
