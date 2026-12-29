# Rapport de mini-projet : création d'un site web personnel

| | |
| --- | --- |
| **Étudiant** | Amir Gammar, 1re année GI |
| **Matière** | Programmation web I |
| **Enseignante** | Mme Fatma Ellouze |
| **Établissement** | Institut International de Technologie (IIT), Sfax |
| **Année universitaire** | 2026–2027 |
| **Lien du site** | <https://ibenk28.github.io/amir-portfolio/> |

## 1. Présentation du projet

Ce projet consiste à créer un site web personnel qui présente mon parcours, mes compétences, mon expérience et mes centres d'intérêt. Il s'adresse à l'enseignante de la matière, mais aussi à un recruteur qui voudrait mieux me connaître.

Le site contient les dix pages demandées dans l'énoncé : accueil, formation, compétences, expérience, événements, cours et projets, centres d'intérêt, quiz, témoignage sur l'IIT et contact. J'ai ajouté une onzième page, une carte interactive de la Palestine. Le même menu relie toutes les pages.

Le design utilise un fond gris charbon, un texte clair et une seule couleur d'accent, le cuivre, qui rappelle les circuits imprimés. Sur la page d'accueil, un plan du site présente les dix autres pages sous forme de cases.

![Page d'accueil](assets/images/captures/accueil.png)

*Figure 1 : page d'accueil, avec le menu, la biographie et le bouton de téléchargement du CV.*

## 2. Technologies utilisées

| Technologie | Rôle dans le projet |
| --- | --- |
| HTML5 | Structure des pages, avec des balises sémantiques |
| CSS3 | Mise en forme, grilles, animations et adaptation aux écrans |
| JavaScript | Quiz, carte interactive, formulaire de contact et menu sur téléphone |
| GitHub Pages | Hébergement du site |

Aucun framework n'est utilisé.

## 3. Arborescence du projet

```
amir-portfolio/
├── index.html, education.html, skills.html, experience.html, events.html,
│   courses.html, interests.html, quiz.html, iit-testimonial.html,
│   contact.html, palestine.html
├── css/
│   └── style.css          style commun aux onze pages
├── js/
│   ├── main.js            menu sur téléphone
│   ├── quiz.js            progression et correction du quiz
│   ├── contact.js         préparation de l'e-mail
│   └── palestine.js       textes de la carte
├── assets/
│   ├── images/            photo, icônes, schémas et captures d'écran
│   ├── certificates/      certificats et diplômes
│   ├── cv/                CV en PDF
│   └── fonts/             police du site
├── README.md              guide d'installation et de publication
└── rapport.md             ce rapport
```

Chaque type de fichier a son dossier. Tous les chemins sont relatifs, ce qui permet au site de fonctionner sur un ordinateur et sur GitHub Pages.

## 4. Fichiers principaux

### Les pages HTML

Toutes les pages suivent la même structure : `header` contient le nom et le menu, `main` le contenu et `footer` le pied de page. Les autres balises sémantiques sont choisies selon le contenu :

- `section` et `article` séparent les parties d'une page ;
- `aside` contient les informations à côté du texte, comme les coordonnées ;
- `table` présente les matières de chaque semestre ;
- `figure` et `figcaption` associent une image à sa légende ;
- `svg` dessine la carte de la Palestine ;
- `form`, `label` et `input` structurent le quiz et le formulaire de contact.

### Le fichier style.css

Les onze pages utilisent ce seul fichier. Les couleurs sont des variables définies dans `:root`, ce qui permet de les changer à un seul endroit. Les règles communes, comme les cadres ou les textes gris, sont regroupées pour éviter les répétitions. Les mises en page utilisent Grid et Flexbox. Les règles `@media` adaptent le site : sous 1200 pixels, le menu latéral devient une barre en haut, et sous 750 pixels, le contenu passe sur une colonne.

![Version téléphone, menu fermé puis ouvert](assets/images/captures/mobile.png)

*Figure 2 : version téléphone, avec le menu fermé puis ouvert.*

![Page Compétences](assets/images/captures/competences.png)

*Figure 3 : page Compétences, classée par domaine et sans niveau chiffré.*

### Les fichiers JavaScript

Chaque fonction est appelée depuis le HTML, par exemple avec `onclick` pour un clic.

- `main.js` contient `toggleMenu()`, qui ouvre et ferme le menu sur téléphone.
- `contact.js` contient `sendEmail()`. Le navigateur vérifie les champs avec `required` et `type="email"`. La fonction refuse ensuite un champ rempli d'espaces, puis ouvre la messagerie du visiteur avec un lien `mailto:`, car GitHub Pages ne peut pas envoyer d'e-mail.
- `palestine.js` contient `show()`, qui affiche le texte choisi et cache les autres. Au survol de la carte, le visiteur lit l'histoire de la Palestine. Au clic sur une ville, il lit l'origine de son nom et ce qui la rend connue.
- `quiz.js` corrige le quiz. Il est expliqué dans la partie suivante.

![Page Palestine](assets/images/captures/palestine.png)

*Figure 4 : page Palestine, après un clic sur Jérusalem.*

## 5. Le quiz interactif

Le quiz est un formulaire HTML de 12 questions, réparties en quatre thèmes : programmation, architecture des ordinateurs, Internet des objets et informatique générale. Chaque question propose quatre réponses, sous forme de boutons radio. Une seule est correcte.

Dans le HTML, la bonne réponse a `value="correct"` et les autres ont `value="wrong"`. Le fonctionnement suit quatre étapes :

1. **Progression.** À chaque réponse, `updateProgress()` compte les réponses cochées et met à jour la barre.
2. **Vérification.** Chaque question a l'attribut `required`. Au clic sur « Valider mes réponses », le navigateur montre la première question oubliée et la note n'est pas calculée.
3. **Note et correction.** `checkQuiz()` regarde chaque réponse. Elle compte les réponses justes, met la bonne réponse en vert et l'erreur éventuelle en rouge. La liste des réponses correctes apparaît sous la note, avec une explication pour chacune.
4. **Nouvel essai.** Le bouton « Recommencer le quiz » ouvre à nouveau la page, donc tout repart de zéro.

Voici la partie de `checkQuiz()` qui calcule la note :

```js
for (const answer of answers) {
  const input = answer.querySelector("input");

  // Le visiteur a coché la bonne réponse : un point de plus
  if (input.checked && input.value === "correct") {
    score = score + 1;
  }
}
```

![Résultat du quiz](assets/images/captures/quiz.png)

*Figure 5 : résultat du quiz, avec une réponse incorrecte, la note et la liste des réponses correctes.*

## 6. Conclusion

Le site répond aux demandes de l'énoncé : les dix pages demandées, reliées par un menu, une feuille de style commune, des balises sémantiques, un quiz noté en JavaScript et un formulaire de contact. Il pourra évoluer avec de nouveaux projets au cours du cycle ingénieur.
