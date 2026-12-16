# On mange quoi aujourd’hui ? (OMQA)

*Des idées de repas pour chaque jour.*

Application de planification des repas destinée en priorité aux foyers ivoiriens. Prototype autonome, sans service cloud.

## Démarrage local

Ouvrir `index.html` dans un navigateur. Pour tester via HTTP local, lancer `python3 -m http.server 8000` depuis la racine du projet, puis ouvrir `http://localhost:8000`.

## Organisation actuelle

- `index.html` : point d’entrée.
- `assets/app.js` : navigation, planning, préférences, compte local, portions et favoris.
- `assets/recipes.js` : catalogue des recettes.
- `assets/pantry.js` : recherche à partir des ingrédients disponibles.
- `assets/export.js` : export du menu hebdomadaire en PDF.
- `assets/style.css` : interface responsive.
- `assets/images/` : visuels des recettes, nommés par identifiant.
- `validation/` : galeries de contrôle des visuels.
- `docs/` : décisions et documentation produit.
- `scripts/check.mjs` : contrôles locaux, sans dépendances (Node.js 18+).

## Contrôle avant commit

Exécuter `node scripts/check.mjs` depuis la racine. Ouvrir ensuite l’application pour vérifier les interactions, le responsive, le stockage local et l’export PDF.

## Périmètre actuel

Planning hebdomadaire à trois repas, suggestions, saisie libre, 80 recettes, filtres, portions, favoris, recherche par ingrédients et export PDF A4 paysage. Les images sont générées par IA et restent à valider sur le plan culinaire. Le compte et les notifications sont des parcours locaux/prototypes, sans authentification réelle ni envoi de notifications.

Aucun déploiement Netlify, Firebase ou Supabase n’est prévu à cette étape. Ne pas ajouter de secrets ou de données personnelles au dépôt. CAP reste indépendant.
