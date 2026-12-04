# Lien vers l'annuaire Je suis numérique

Branche `claude/project-thread-0fd5ft` · 2026-12-04

## Ce qui a été fait
- Petit lien « Référencé sur Je suis numérique » dans le bas du pied de page, après « © année Baptiste Sandoz », vers https://www.jesuisnumerique.fr.
- Le même lien dans le pied des pages lisibles sans JavaScript (`front/src/seo/prerendu.ts`), pour que l'annuaire le trouve même sans exécuter le JavaScript.

## À quoi ça sert
L'annuaire jesuisnumerique.fr demande un lien retour pour valider l'inscription. Le lien est discret (petit texte gris) mais
visible et suivi : un lien vraiment caché peut être pénalisé par Google et ne serait pas détecté par l'annuaire.

## Comment l’utiliser
Présent sur toutes les pages ; adresse à donner à l'annuaire : https://bsandoz.fr/. Libellé et adresse : `footer.annuaire` dans `front/src/data/navigation.ts`.

## Tests
- **unitaires** : `Footer.test.tsx` vérifie le libellé, l'adresse et l'absence de `nofollow`.
- **unitaires** : `prerendu.test.ts` vérifie que chaque page lisible sans JavaScript contient le lien.
Lancer : `npm run test -w front`, `npm run lint`, `npm run build`

## Fichiers principaux
- `front/src/data/navigation.ts`
- `front/src/components/Footer/Footer.tsx`, `Footer.module.css`, `Footer.test.tsx`
- `front/src/seo/prerendu.ts`, `prerendu.test.ts`

## Reste ouvert
Mise en ligne sur bsandoz.fr après fusion dans `main`.
