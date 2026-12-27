# Guide de maintenance

## Modifier un texte
Chaque texte porte un repère, par exemple `data-i18n="home.h1"`.
Modifier **les deux** : `locales/fr.json` et `locales/en.json` (même clé).
Modifier aussi le texte français dans la page HTML (il s'affiche avant le chargement et sert au référencement).
Le texte de `fr.json` remplace celui du HTML à l'affichage.

L'en-tête et le pied de page sont répétés dans chaque fichier HTML : utiliser « Rechercher et remplacer »
dans tous les fichiers (utile pour les téléphones, l'e-mail et les réseaux sociaux).

## Coordonnées
Rechercher `77 46 52 26`, `22677465226`, `touvinbal@gmail.com`, `Secteur 09`, `5546` dans les HTML et les JSON.
Carte : dans `contact.html`, remplacer `12.3714,-1.5197` par la position exacte du siège.

## Remplacer une image
Toutes les photos sont dans `assets/img/photos/`. Pour en changer une, envoyer un fichier **portant exactement
le même nom** (extension `.jpg` comprise, en minuscules). Attendre environ 10 minutes, puis recharger.

| Fichier | Emplacement |
|---|---|
| `acceuil.1.jpg` à `acceuil.6.jpg` | diaporama de l’accueil (paysage, 1600 px de large ou plus) |
| `a_propos1.jpg` | présentation (accueil) et « Notre histoire » |
| `eau_potable1.jpg`, `assainissement1.jpg`, `am_nagement.jpg` | les trois domaines (accueil et services) |
| `realisation1.jpg` à `realisation6.jpg` | les six projets |
| `directeur.jpg` | Directeur général (portrait) |

Tailles conseillées : diaporama 1920 × 1080 ; présentation et domaines 1200 × 900 ; projets 1200 × 750 ;
Directeur général 800 × 1000. Moins de 300 Ko par image.

Logo : `assets/img/logo/logo-mtp.png` et `favicon.png`.

## Aspects techniques des prestations
Dans `services.html`, chaque prestation est un bloc `<details>`. Modifier le texte dans ce bloc et sous la même
clé dans `locales/fr.json` et `en.json`.

## Ajouter un projet
1. Envoyer la photo (`.jpg`) dans `assets/img/photos/`.
2. Dans `assets/js/projects-data.js`, copier un bloc, changer `id` (unique), les textes `fr` et `en`,
   `category` et `image` (une seule photo par projet).

Les textes des projets sont dans ce fichier (et non dans les JSON) pour qu'un projet tienne en un seul bloc.

## Avant la mise en ligne définitive
Vérifier les chiffres clés, l’histoire, les projets, les horaires et les aspects techniques : ils sont provisoires.
Remettre les coordonnées officielles, puis retirer la mention « Version de démonstration » (`foot.demo`)
et la ligne `noindex` marquée PROVISOIRE dans chaque page.

## Réseaux sociaux et formulaire
Liens des icônes : objet `SOCIAL` au début de `assets/js/main.js`.
Identifiant Formspree : `FORMSPREE_ID` au début de `assets/js/form.js`.
