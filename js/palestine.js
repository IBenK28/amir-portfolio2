// palestine.js : les textes de la carte

// Cache tous les textes, puis affiche celui qui a cet id. Exemple : show("gaza")
function show(id) {
  const texts = document.querySelectorAll(".texts article");

  for (const text of texts) {
    text.hidden = true;
  }

  document.getElementById(id).hidden = false;
}

// La souris passe sur la carte : l'histoire remplace la consigne du début.
// Si le visiteur lit déjà le texte d'une ville, ce texte reste affiché.
function showHistory() {
  if (document.getElementById("help").hidden === false) {
    show("history");
  }
}
