# Guide de maintenance

## Modifier un texte
Chaque texte porte un repère, par exemple `data-i18n="home.h1"`.
Modifier **les deux** : `locales/fr.json` et `locales/en.json` (même clé).
Modifier aussi le texte français dans la page HTML (il s'affiche avant le chargement et sert au référencement).
Le texte de `fr.json` remplace celui du HTML à l'affichage.

L'en-tête et le pied de page sont répétés dans chaque fichier HTML : utiliser « Rechercher et remplacer »
dans tous les fichiers (utile pour les téléphones, l'e-mail et les réseaux sociaux).

## Coordonnées
Rechercher `25 00 00 00`, `22625000000`, `70 00 00 00`, `22670000000`, `contact@balima-sarl.com`,
`Secteur 15`, `linkedin.com` et `facebook.com` (HTML et JSON).
Carte : dans `contact.html`, remplacer `12.3714,-1.5197` par la position réelle.

## Remplacer une image
    python outils/optimiser_image.py photo.jpg assets/img/services/eau-potable
Reprendre le nom de l'image à remplacer. La bannière d'accueil utilise `assets/img/hero/accueil`
(`.jpg`, `.webp`, `-800.jpg`, `-800.webp` ; à préparer avec un éditeur d’images, 1376 et 800 px de large) et `partage.jpg` (1200 × 630).
Portraits : `assets/img/team/membre-1.jpg` et `.webp` (600 × 450), sans version mobile.
Logo : remplacer `assets/img/logo/logo.svg`.

## Aspects techniques des prestations
Dans `services.html`, chaque prestation est un bloc `<details>`. Modifier le texte dans ce bloc et sous la même
clé dans `locales/fr.json` et `en.json`.

## Diaporama de l’accueil
Images : `assets/img/hero/accueil` puis `slide-2`, `slide-3`, `slide-4` (`.jpg` et `.webp`).
Largeur conseillée : 1600 px au moins. Garder les mêmes noms pour les remplacer.

## Ajouter un projet
1. Préparer les photos avec l'outil ci-dessus, dans `assets/img/projects/`.
2. Dans `assets/js/projects-data.js`, copier un bloc, changer `id` (unique), les textes `fr` et `en`,
   `category` et `image` (une seule photo par projet).

Les textes des projets sont dans ce fichier (et non dans les JSON) pour qu'un projet tienne en un seul bloc.

## Retirer les mentions « À remplacer »
Seulement une fois le contenu réel en place :
- pages HTML : supprimer l'élément `<span class="todo ...">…</span>` correspondant ;
- projets : supprimer la ligne `placeholder: true` du projet.

Retirer aussi la phrase « Valeurs indicatives, à valider » (`about.figures.sub`) après validation des chiffres.

## Après une modification du style ou des scripts
Augmenter le numéro `?v=4` dans toutes les pages HTML (et dans `assets/js/i18n.js` pour les traductions) :
les navigateurs rechargeront alors les nouveaux fichiers.
