// contact.js : prépare l'e-mail du visiteur
// GitHub Pages ne peut pas envoyer d'e-mail : le site ouvre donc la messagerie du visiteur.

function sendEmail() {
  // Lit les quatre champs. trim() enlève les espaces au début et à la fin
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  const error = document.getElementById("error");
  const success = document.getElementById("success");

  // Un champ est vide : affiche l'erreur et s'arrête ici
  if (name === "" || subject === "" || message === "") {
    error.hidden = false;
    success.hidden = true;
    return;
  }

  error.hidden = true;
  success.hidden = false;

  // Ouvre la messagerie. encodeURIComponent protège les espaces et les accents
  const text = message + "\n\n" + name + "\n" + email;
  window.location.href = "mailto:amirgammar2@gmail.com" +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(text);
}
