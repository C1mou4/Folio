# Portfolio — HTML / CSS / JS

Portfolio statique prêt pour **GitHub Pages** : aucune dépendance, aucun build.
Ouvrez simplement `index.html` dans un navigateur.

## Structure

```
PortFolio/
├── index.html   → contenu (textes, projets, liens)
├── style.css    → mise en page, thèmes clair/sombre, responsive
├── script.js    → menu mobile, thème, navigation active, animations
└── README.md
```

## Personnaliser

1. **Nom / initiales**
   - `index.html` : titre, `<h1>`, logo `PN`, initiales de l'avatar.
   - Remplacez le bloc `.avatar` par une photo :
     ```html
     <img class="avatar" src="photo.jpg" alt="Portrait de Prénom Nom">
     ```
     puis déposez `photo.jpg` à côté de `index.html`.

2. **E-mail et réseaux**
   - Cherchez `prenom.nom@email.com`, `votre-utilisateur` (GitHub)
     et `votre-profil` (LinkedIn), puis remplacez-les.

3. **Projets** : dupliquez un `<article class="project-card">` dans la section
   `#projets` et mettez à jour le titre, la description, les tags et les liens
   `Code` / `Démo` (remplacez les `href="#"`).

4. **Couleurs** : modifiez `--accent` et `--accent-2` en haut de `style.css`
   (la version sombre se règle dans le bloc `[data-theme="dark"]`).

5. **Photo de profil / favicon** : le favicon est un SVG inline dans le `<head>`.

## Mettre en ligne sur GitHub Pages

### Option A — dépôt utilisateur (URL la plus courte)

1. Créez un dépôt public nommé **`votre-utilisateur.github.io`**.
2. Poussez les fichiers **à la racine** du dépôt :
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/votre-utilisateur/votre-utilisateur.github.io.git
   git push -u origin main
   ```
3. Le site est publié sur `https://votre-utilisateur.github.io/`
   (quelques minutes la première fois).

### Option B — dépôt de projet

1. Poussez les fichiers dans un dépôt public (ex. `portfolio`), branche `main`.
2. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch**,
   branche **`main`**, dossier **`/ (root)`**, puis **Save**.
3. Le site est publié sur `https://votre-utilisateur.github.io/portfolio/`.

> Les chemins sont relatifs (`style.css`, `script.js`), donc le site fonctionne
> aussi bien à la racine que dans un sous-dossier.
