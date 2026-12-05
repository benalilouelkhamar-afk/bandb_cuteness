// Catalogue B & B Cuteness — prix relevés sur les publications Instagram.
// price: null => "Prix sur WhatsApp"
window.BB = {
  whatsapp: "212626375486",
  instagram: "https://www.instagram.com/bandb_cuteness/",
  sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
  categories: [
    { id: "all", label: "Tout" },
    { id: "nuisettes", label: "Nuisettes" },
    { id: "peignoirs", label: "Nuisette & peignoir" },
    { id: "satin", label: "Satin de soie" },
    { id: "pyjamas", label: "Pyjamas" }
  ],
  products: [
    { id: "dentelle-noire", name: "Nuisette 4 pièces en dentelle", color: "Noir", cat: "nuisettes", price: 140, tag: "Nouvelle collection", img: ["nuisette-dentelle-noire", "nuisette-dentelle-noire-longue"], fabric: "Dentelle" },
    { id: "dentelle-marine", name: "Nuisette 4 pièces en dentelle", color: "Bleu nuit", cat: "nuisettes", price: 140, img: ["nuisette-dentelle-marine", "robe-dentelle-marine"], fabric: "Dentelle" },
    { id: "tulle-rose", name: "Nuisette 2 pièces en tulle", color: "Rose cœurs", cat: "nuisettes", price: 150, tag: "Back in stock", img: ["nuisette-rose-coeurs"], fabric: "Tulle" },
    { id: "corset-marine", name: "Nuisette corset dentelle", color: "Marine", cat: "nuisettes", price: null, img: ["nuisette-corset-marine"], fabric: "Dentelle & tulle" },
    { id: "longue-noire", name: "Nuisette longue dentelle", color: "Noir", cat: "nuisettes", price: null, img: ["nuisette-dentelle-noire-longue"], fabric: "Dentelle" },
    { id: "robe-marine", name: "Robe longue dentelle fendue", color: "Marine", cat: "nuisettes", price: null, img: ["robe-dentelle-marine"], fabric: "Dentelle" },

    { id: "peignoir-tulle-rouge", name: "Nuisette peignoir en tulle", color: "Rouge passion", cat: "peignoirs", price: 190, tag: "Best-seller", img: ["peignoir-tulle-rouge"], fabric: "Tulle" },
    { id: "peignoir-corail", name: "Nuisette peignoir en tulle", color: "Corail fleuri", cat: "peignoirs", price: 190, img: ["peignoir-corail"], fabric: "Tulle" },
    { id: "peignoir-mousseline", name: "Nuisette peignoir en mousseline", color: "Rouge feuillage", cat: "peignoirs", price: 170, img: ["peignoir-mousseline-rouge"], fabric: "Mousseline" },
    { id: "peignoir-feuilles", name: "Peignoir imprimé & nuisette", color: "Rouge & crème", cat: "peignoirs", price: null, img: ["peignoir-rouge-feuilles"], fabric: "Mousseline" },
    { id: "peignoir-fleuri", name: "Peignoir fleuri & nuisette", color: "Fuchsia", cat: "peignoirs", price: null, img: ["peignoir-rose-fleuri"], fabric: "Mousseline" },
    { id: "peignoir-noir-rouge", name: "Peignoir tulle & nuisette", color: "Noir & rouge", cat: "peignoirs", price: null, img: ["peignoir-noir-rouge"], fabric: "Tulle" },
    { id: "peignoir-ivoire", name: "Nuisette & peignoir", color: "Ivoire", cat: "peignoirs", price: null, img: ["peignoir-ivoire"], fabric: "Satin & dentelle" },

    { id: "satin-rouge", name: "Nuisette peignoir satin de soie", color: "Rouge", cat: "satin", price: 200, tag: "Luxe", img: ["satin-rouge"], fabric: "Satin de soie" },
    { id: "satin-chocolat", name: "Ensemble 2 pièces satin de soie", color: "Chocolat", cat: "satin", price: 170, img: ["satin-chocolat", "satin-chocolat-2"], fabric: "Satin de soie" },

    { id: "pyjama-caramel", name: "Ensemble 2 pièces en viscose", color: "Carreaux caramel", cat: "pyjamas", price: 140, img: ["pyjama-carreaux-marron"], fabric: "Viscose" },
    { id: "pyjama-bleu", name: "Ensemble 2 pièces en viscose", color: "Carreaux bleu", cat: "pyjamas", price: 140, img: ["pyjama-carreaux-bleu"], fabric: "Viscose" },
    { id: "pyjama-prune", name: "Pyjama côtelé & dentelle", color: "Prune", cat: "pyjamas", price: 130, img: ["pyjama-violet"], fabric: "Viscose côtelée" },
    { id: "pyjama-velours", name: "Pyjama 2 pièces en velours", color: "Bordeaux", cat: "pyjamas", price: 130, tag: "Hiver", img: ["pyjama-velours-bordeaux", "velours-collage"], fabric: "Velours" },
    { id: "pyjama-3p", name: "Pyjama 3 pièces coton viscose", color: "Framboise", cat: "pyjamas", price: 160, img: ["pyjama-3p-framboise"], fabric: "Coton viscose" }
  ]
};
