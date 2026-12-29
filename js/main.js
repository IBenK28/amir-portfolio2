// main.js : le menu sur téléphone et tablette, pour toutes les pages

// Ouvre ou ferme le menu : ajoute la classe "open", ou l'enlève si elle est déjà là.
// Dans style.css, .menu.open rend le menu visible.
function toggleMenu() {
  document.querySelector(".menu").classList.toggle("open");
}
