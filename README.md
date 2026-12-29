# Site web personnel d'Amir Gammar

Mini-projet de Programmation web I, 1re année du cycle ingénieur en génie informatique, Institut International de Technologie (IIT), 2026–2027.

Le site est écrit en HTML5, CSS3 et JavaScript, sans framework. Il contient onze pages, dont un quiz corrigé automatiquement, une carte interactive et un formulaire de contact.

## Organisation des fichiers

```
amir-portfolio/
├── index.html              Accueil
├── education.html          Formation
├── skills.html             Compétences
├── experience.html         Expérience
├── events.html             Événements et certifications
├── courses.html            Cours et projets
├── interests.html          Centres d'intérêt
├── quiz.html               Quiz de 12 questions
├── iit-testimonial.html    Témoignage sur l'IIT
├── contact.html            Contact
├── palestine.html          Carte interactive de la Palestine
├── css/
│   └── style.css           Feuille de style commune aux 11 pages
├── js/
│   ├── main.js             Menu sur téléphone
│   ├── quiz.js             Progression et correction du quiz
│   ├── contact.js          Préparation de l'e-mail
│   └── palestine.js        Textes de la carte
├── assets/
│   ├── images/             Photo, icônes, schémas, images des projets
│   │   ├── icones/
│   │   └── captures/       Captures d'écran du site
│   ├── certificates/       Certificats et diplômes
│   ├── cv/                 CV en PDF
│   └── fonts/              Police Mona Sans (licence libre OFL)
├── README.md
├── rapport.md              Rapport du projet
└── rapport.pdf             Le même rapport, prêt à rendre
```

## À compléter

| Fichier | À faire |
| --- | --- |
| `education.html` | Remplacer les images provisoires des deux diplômes. |
| `events.html` | Remplacer les images provisoires des deux certificats. |
| `courses.html` | Remplacer `jeu-carte.svg`, une illustration, par une vraie capture du jeu. |
| `rapport.md` et `rapport.pdf` | Vérifier que le lien du site fonctionne après la publication. |

Pour remplacer une image, copiez votre fichier dans le bon dossier, puis changez son nom dans la balise `img` :

```html
<img src="assets/certificates/nmtc-v4.jpg" alt="Certificat de participation NMTC V4 Challenger">
```

## Ouvrir le site sur son ordinateur

Double-cliquez sur `index.html`. Aucune installation n'est nécessaire.

Pour travailler avec un petit serveur local, si Python est installé :

```bash
cd amir-portfolio
python3 -m http.server 8000
```

Sous Windows, la commande est souvent `python -m http.server 8000`. Ouvrez ensuite <http://localhost:8000>.

## Mettre le projet sur GitHub

### Méthode 1 : avec le navigateur

1. Connectez-vous à <https://github.com>, puis cliquez sur **New repository**.
2. Nommez le dépôt `amir-portfolio`, choisissez **Public**, puis cliquez sur **Create repository**.
3. Cliquez sur **uploading an existing file**.
4. Ouvrez le dossier `amir-portfolio` et glissez **son contenu** dans la page. `index.html` doit être à la racine du dépôt.
5. Cliquez sur **Commit changes**.

### Méthode 2 : avec Git

Créez d'abord un dépôt vide nommé `amir-portfolio` sur GitHub, puis lancez ces commandes :

```bash
cd amir-portfolio
git init
git add .
git commit -m "Ajout du site web personnel"
git branch -M main
git remote add origin https://github.com/IBenK28/amir-portfolio.git
git push -u origin main
```

Après une modification :

```bash
git add .
git commit -m "Description de la modification"
git push
```

## Activer GitHub Pages

1. Dans le dépôt, ouvrez **Settings**.
2. Dans le menu de gauche, cliquez sur **Pages**.
3. Sous **Build and deployment**, choisissez **Deploy from a branch** comme source.
4. Choisissez la branche `main` et le dossier `/(root)`, puis cliquez sur **Save**.
5. Attendez la publication, qui peut prendre jusqu'à 10 minutes. Le site est ensuite disponible à l'adresse `https://ibenk28.github.io/amir-portfolio/`.

Avec un compte GitHub gratuit, le dépôt doit être public. Tous les chemins du site sont relatifs (`css/style.css` et non `/css/style.css`) : il fonctionne donc aussi dans ce sous-dossier. GitHub distingue les majuscules : `Photo.jpg` et `photo.jpg` sont deux fichiers différents.

Documentation officielle : [configurer la source de publication de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Formulaire de contact

GitHub Pages publie des fichiers, mais ne peut pas envoyer d'e-mail. Le navigateur vérifie d'abord les champs, grâce à `required` et `type="email"`. Ensuite, `contact.js` ouvre la messagerie du visiteur avec le message déjà écrit.

Pour recevoir les messages directement, il faut un service externe comme Formspree ou Web3Forms.

## Comprendre le code

Ces questions reviennent souvent lors d'une évaluation.

- **Comment le quiz connaît-il les bonnes réponses ?** Dans `quiz.html`, la bonne réponse de chaque question a `value="correct"`. Les trois autres ont `value="wrong"`.
- **Comment la note est-elle calculée ?** `checkQuiz()` regarde chaque réponse. Si elle est cochée et si sa valeur est `correct`, la fonction ajoute 1 au score.
- **Que se passe-t-il s'il manque une réponse ?** Chaque question a l'attribut `required`. Le navigateur refuse l'envoi et montre la question oubliée.
- **Pourquoi `return false` dans la balise `form` ?** Sans lui, le navigateur recharge la page à l'envoi du formulaire et la correction disparaît.
- **Comment la carte sait-elle quelle ville est choisie ?** Chaque ville appelle `show()` avec son nom, par exemple `onclick="show('gaza')"`. La fonction cache tous les textes, puis affiche celui qui a `id="gaza"`.
- **À quoi servent les variables CSS ?** Les couleurs sont définies une fois dans `:root`. Changer `--color-accent` change l'orange de tout le site.
- **Comment le site s'adapte-t-il au téléphone ?** Les règles `@media`, à la fin de `style.css`, changent les grilles selon la largeur de l'écran.
