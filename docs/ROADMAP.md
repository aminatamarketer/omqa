# Feuille de route

## Référence actuelle : V1.0.2 (en cours de validation)

Prototype local avec 80 recettes et 80 visuels générés. Stabilisation avant mise en ligne.

## Priorités

1. [Terminé] Restaurer le script principal et vérifier les 80 recettes, 80 images, ressources et la syntaxe JavaScript. Les tests fonctionnels restent à réaliser.
2. Contrôler les 80 images recette par recette : authenticité, ingrédients, présentation, cadrage ; revoir en priorité la sauce claire au poisson et les sauces concernées.
3. Vérifier les quantités et les préparations des 80 recettes, notamment avec Marmiton et Koki Afrique comme références, sans recopier leurs textes.
4. Vérifier les interactions : suggestions du jour, complément du menu, conservation des repas personnels, portions, filtres et recherche par ingrédients.
5. Tester Safari/iPhone et la persistance locale réelle. Contrôler également le PDF validé.
6. Étudier la planification mensuelle et annuelle ainsi que la liste de courses, sans présumer de leur validation.

## Hors périmètre actuel

Hébergement Netlify, Firebase/Supabase, authentification réelle, notifications envoyées et synchronisation. Ne pas utiliser l’infrastructure de CAP.

## Versionnement proposé

Conserver `main` comme référence stable ; utiliser une branche de travail `develop` ou une branche dédiée à chaque correction puis une pull request. Ne pas déplacer les fichiers existants avant la restauration du script et les contrôles de non-régression.
