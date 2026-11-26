// ===== Panier d'achat : script.js =====
// Sélecteurs adaptés au fichier index.html fourni :
//   .list-products > .card-body -> conteneur d'un produit
//   .fa-plus-circle   -> bouton "+"
//   .fa-minus-circle  -> bouton "-"
//   .fa-trash-alt     -> bouton supprimer
//   .fa-heart         -> bouton cœur
//   .quantity         -> quantité de l'article
//   .unit-price       -> prix unitaire (ex. "100 $")
//   .total            -> prix total du panier

const SEL = {
  // Dans votre HTML, ".card-body" existe deux fois par produit (un div externe
  // et un div interne). On cible uniquement le div externe, enfant direct de .list-products.
  article: ".list-products > .card-body",
  plus: ".fa-plus-circle",
  moins: ".fa-minus-circle",
  supprimer: ".fa-trash-alt",
  coeur: ".fa-heart",
  quantite: ".quantity",
  prixUnitaire: ".unit-price",
  total: ".total",
};

// Lit un nombre dans un texte ("100 $" -> 100)
function lireNombre(texte) {
  const n = parseFloat(String(texte).replace(/[^\d.,]/g, "").replace(",", "."));
  return isNaN(n) ? 0 : n;
}

// La quantité peut être dans un <span> ou dans un <input>
function lireQuantite(article) {
  const el = article.querySelector(SEL.quantite);
  return parseInt(el.tagName === "INPUT" ? el.value : el.textContent, 10) || 0;
}

function ecrireQuantite(article, valeur) {
  const el = article.querySelector(SEL.quantite);
  if (el.tagName === "INPUT") el.value = valeur;
  else el.textContent = valeur;
}

// Recalcule le total à partir de tous les articles encore présents
function mettreAJourTotal() {
  let total = 0;
  document.querySelectorAll(SEL.article).forEach((article) => {
    const prix = lireNombre(article.querySelector(SEL.prixUnitaire).textContent);
    total += prix * lireQuantite(article);
  });
  document.querySelector(SEL.total).textContent =
    Math.round(total * 100) / 100 + " $";
}

// Un seul écouteur sur le document (délégation d'événements) :
// il continue de fonctionner même après la suppression d'articles.
document.addEventListener("click", (event) => {
  const cible = event.target;
  const article = cible.closest(SEL.article);
  if (!article) return;

  // 1) Bouton "+"
  if (cible.closest(SEL.plus)) {
    ecrireQuantite(article, lireQuantite(article) + 1);
    mettreAJourTotal();
    return;
  }

  // 1) Bouton "-" (la quantité ne descend pas sous 0)
  if (cible.closest(SEL.moins)) {
    const quantite = lireQuantite(article);
    if (quantite > 0) ecrireQuantite(article, quantite - 1);
    mettreAJourTotal();
    return;
  }

  // 2) Supprimer l'article du panier
  if (cible.closest(SEL.supprimer)) {
    article.remove();
    mettreAJourTotal();
    return;
  }

  // 3) Cœur "j'aime" : on bascule une classe et la couleur
  const coeur = cible.closest(SEL.coeur);
  if (coeur) {
    const aime = coeur.classList.toggle("liked");
    coeur.style.color = aime ? "red" : "";
    return;
  }
});

// Total correct dès le chargement de la page
mettreAJourTotal();
