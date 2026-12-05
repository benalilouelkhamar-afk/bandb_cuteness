# B & B Cuteness — Pyjamas & Lingerie

Site boutique + commande WhatsApp pour [@bandb_cuteness](https://www.instagram.com/bandb_cuteness/).

## Pages
- `index.html` — Accueil (intro rideaux, univers, coups de cœur, boudoir)
- `boutique.html` — Toute la collection, filtres (`?cat=nuisettes|peignoirs|satin|pyjamas`) et tri par prix
- `produit.html?id=…` — Fiche produit (galerie, taille, quantité, pochette, WhatsApp, produits liés)
- `tailles.html` — Guide des tailles + comment se mesurer
- `livraison.html` — Livraison, échange (pyjamas uniquement), FAQ
- `apropos.html` — La maison
- `contact.html` — WhatsApp, Instagram, formulaire vers WhatsApp
- `commande.html` — Pochette (panier) + coordonnées, envoi de la commande sur WhatsApp
- `404.html`

## Modifier
- Produits et prix : `js/data.js` (prix `null` = "Prix sur WhatsApp")
- Styles : `css/style.css` · Logique : `js/app.js`

HTML / CSS / JS statique : déployable tel quel sur GitHub Pages, Vercel ou Netlify.
