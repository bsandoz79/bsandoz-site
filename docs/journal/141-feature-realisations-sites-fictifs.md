# Sites fictifs dans les réalisations : couvreur, avocat, architecte

Branche `feature/realisations-sites-fictifs` · 2026-11-28

## Ce qui a été fait
Baptiste veut que chaque site fictif qu'il réalise pour montrer un métier apparaisse sur bsandoz.fr comme exemple.
- **Trois nouvelles réalisations**, après Perfect Clean :
  - `/realisations/couvreur` : Sandoz Couverture (artisan couvreur, métier « Artisans et services ») ;
  - `/realisations/avocat` : Maître Baptiste Sandoz (avocat pénaliste, métier « Professions libérales ») ;
  - `/realisations/architecte` : Baptiste Sandoz Architecture (agence d'architecture hôtelière, métier « Professions libérales »).
- Chacune a son contexte, son besoin, sa solution, six fonctionnalités et six captures 1 280 × 720. Avocat et architecte ont un bouton « Voir le site fictif » vers leur site en ligne. Le couvreur n'en a pas encore : son sous-domaine n'est pas créé.
- **Marquage « Exemple »** : nouveau champ `exemple` dans `Realisation`. La carte porte le badge « Exemple » (déjà prévu pour les exemples d'outils), et la page du projet affiche sous le résumé : « Site fictif : cette entreprise n'existe pas. Je l'ai imaginée pour montrer ce que je peux réaliser pour ce métier. »
- **Nouveau métier dans le filtre** : « Professions libérales ».
- Perfect Clean garde son libellé « démo » sans badge : l'accueil montre les trois premières réalisations sans aucun « Exemple ».

## Captures
Prises sur chaque site construit en local (o2switch bloque les captures automatiques) :
- `apps/couvreur/front` et `apps/avocat/front` de bsandoz-booking ;
- `architecte-demo`.

Pour le couvreur, une capture est prise pendant l'animation d'arrivée (rinçage) et une après.

## Tests
- **fonctionnels** : compteurs de la page Réalisations (10 projets, 7 sites web), filtre « Artisans et services » (3 projets, dont Sandoz Couverture marqué « Exemple »), filtre « Professions libérales » (2 projets marqués « Exemple ») ; mention « Site fictif » sur les trois pages et lien vers le site de l'avocat ; pas de mention sur une vraie réalisation (Croc's).
- **unitaires** : plan du site (30 pages, dont les trois nouvelles), résumé de 80 caractères au plus (test existant).
- Résultats : 409 tests ; lint et build sans erreur (30 pages lisibles sans JavaScript).
Lancer : `npm run test -w front`, `npm run lint`, `npm run build`

## Fichiers principaux
- `front/src/data/realisations.ts`, `realisationsIds.ts`, `secteurs.ts`
- `front/src/pages/Realisation/Realisation.tsx` et `.module.css` (mention « Site fictif »)
- `front/src/assets/realisations/couvreur/`, `avocat/`, `architecte/`

## Reste ouvert
- Ajouter le lien « Voir le site fictif » du couvreur (https://couvreur.demo.bsandoz.fr) dès que le sous-domaine est créé et le site envoyé.
- Chaque nouveau site fictif : une fiche de plus ici, avec `exemple: true`.
