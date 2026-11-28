# Lien vers le site fictif du couvreur

Branche `chore/lien-couvreur` · 2026-11-28

## Ce qui a été fait
Le sous-domaine `couvreur.demo.bsandoz.fr` est créé et le site y est envoyé : la page `/realisations/couvreur` a maintenant son bouton « Voir le site fictif », comme l'avocat et l'architecte.

## Tests
- **fonctionnels** : les trois pages de sites fictifs ont un lien « Voir le site fictif » vers `https://<id>.demo.bsandoz.fr`.
Lancer : `npm run test -w front`, `npm run lint`, `npm run build`

## Fichiers principaux
- `front/src/data/realisations.ts`
- `front/src/pages/Realisations/Realisations.test.tsx`

## Reste ouvert
Rien.
