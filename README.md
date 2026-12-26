# BALIMA SARL — site institutionnel

Site statique HTML, CSS et JavaScript, bilingue FR / EN, sans base de données.

## Voir le site sur son ordinateur
Dans le dossier du projet :

    python -m http.server 8000

Puis ouvrir http://localhost:8000. En ouvrant directement `index.html` par double-clic,
la version anglaise ne fonctionne pas (le navigateur bloque la lecture des fichiers JSON).

## Avant la mise en ligne
1. **Formulaire** : créer un formulaire sur https://formspree.io avec l'adresse de réception,
   puis remplacer `VOTRE_ID` à la première ligne de code de `assets/js/form.js`.
   Si l'identifiant est `https://formspree.io/f/abcd1234`, saisir `abcd1234`.
   Envoyer un message d'essai et vérifier sa réception.
2. **Domaine** : remplacer partout `https://balima-sarl.example` par l'adresse réelle
   (pages HTML, `sitemap.xml`, `robots.txt`).
3. **Contenus** : remplacer tout ce qui porte la mention « À remplacer » (voir `GUIDE_MAINTENANCE.md`).
4. **Pages légales** : compléter les champs entre crochets.

## Déploiement
    git init
    git add .
    git commit -m "Site BALIMA SARL"
    git branch -M main
    git remote add origin https://github.com/VOTRE_COMPTE/BALIMA_sarl.git
    git push -u origin main

- **Vercel** (recommandé) : New Project → importer le dépôt → Framework « Other » → Deploy.
  Chaque nouveau `git push` redéploie le site. HTTPS est activé automatiquement.
- **GitHub Pages** : Settings → Pages → « Deploy from a branch » → `main` / `(root)`.
  La page 404 suppose un site à la racine d'un domaine.

## Accès à conserver (à ne pas écrire dans ce dépôt)
Comptes GitHub, Vercel et Formspree : noter le propriétaire de chacun et activer la double authentification.

## Limites connues
- Les deux langues partagent les mêmes adresses (`?lang=en` pour l'anglais). Le référencement
  de l'anglais serait meilleur avec des pages séparées.
- Les polices (Google Fonts) et la carte (Google Maps) sont chargées depuis Google.
