// quiz.js : la progression et la correction du quiz

// Compte les réponses cochées, puis met à jour la barre et le texte
function updateProgress() {
  const count = document.querySelectorAll("input:checked").length;

  document.getElementById("progress-bar").value = count;
  document.getElementById("progress-text").textContent = "Questions répondues : " + count + " sur 12";
}

// Corrige le quiz et affiche la note
function checkQuiz() {
  const answers = document.querySelectorAll(".answer");
  let score = 0;

  // On regarde chaque réponse, une par une
  for (const answer of answers) {
    const input = answer.querySelector("input");

    // C'est la bonne réponse : elle devient verte
    if (input.value === "correct") {
      answer.classList.add("correct");
    }

    // Le visiteur a coché la bonne réponse : un point de plus
    if (input.checked && input.value === "correct") {
      score = score + 1;
    }

    // Le visiteur a coché une mauvaise réponse : elle devient rouge
    if (input.checked && input.value === "wrong") {
      answer.classList.add("wrong");
    }

    // Le visiteur ne peut plus changer sa réponse
    input.disabled = true;
  }

  // Affiche la note, puis descend jusqu'au résultat
  document.getElementById("score").textContent = score + " / 12";
  document.getElementById("result").hidden = false;
  document.getElementById("result").scrollIntoView();
}
