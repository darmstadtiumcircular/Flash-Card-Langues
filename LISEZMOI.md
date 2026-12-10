# Flash Card Langues : application pour téléphone

Vocabulaire espagnol, italien et russe. Une fois publiée sur GitHub Pages, elle s'installe sur l'écran d'accueil et fonctionne sans connexion.

## 1. Mettre les fichiers sur GitHub (une seule fois)

1. Créez un compte sur github.com si vous n'en avez pas.
2. Cliquez sur **+** en haut à droite, puis **New repository**.
3. Nom : `flash-card-langues`. Cochez **Public** (obligatoire pour Pages gratuit). Cliquez sur **Create repository**.
4. Sur la page du dépôt, cliquez sur **uploading an existing file**.
5. Décompressez l'archive, puis glissez dedans **tous les fichiers et le dossier `icons`** : `index.html`, `manifest.webmanifest`, `sw.js`, `icons/`. Ils doivent être à la racine du dépôt, pas dans un sous-dossier.
6. Cliquez sur **Commit changes**.

## 2. Activer la publication

1. Dans le dépôt : **Settings**, puis **Pages** dans le menu de gauche.
2. Sous **Build and deployment**, choisissez **Deploy from a branch**.
3. Branche : `main`, dossier : `/ (root)`, puis **Save**.
4. Attendez une à deux minutes et rechargez la page. L'adresse apparaît en haut :
   `https://VOTRE-NOM.github.io/flash-card-langues/`

## 3. Installer sur le téléphone

- **iPhone (Safari obligatoire)** : ouvrez l'adresse, touchez le bouton Partager, puis **Sur l'écran d'accueil**.
- **Android (Chrome)** : ouvrez l'adresse, menu ⋮, puis **Installer l'application** (ou **Ajouter à l'écran d'accueil**).

Ouvrez l'application une fois avec du réseau. Ensuite elle marche hors ligne.

## À savoir

- La progression (niveaux des mots, mots ajoutés) est gardée **sur l'appareil**. Elle n'est pas synchronisée entre le téléphone et l'ordinateur. Si vous supprimez l'application ou videz les données du navigateur, elle est perdue.
- La lecture à voix haute (bouton Écouter) utilise les voix du téléphone. Selon l'appareil, il faut parfois télécharger la voix russe, italienne ou espagnole dans les réglages d'accessibilité.
- Les polices viennent de Google Fonts et se mettent en mémoire à la première ouverture. Sans elles, l'application s'affiche avec les polices du système.

## Faire une mise à jour

1. Dans le dépôt, cliquez sur le fichier à changer (par exemple `index.html`), puis sur le crayon, ou **Add file > Upload files** pour le remplacer.
2. Dans `sw.js`, changez `flashcards-v1` en `flashcards-v2` (puis v3, etc.) pour que les téléphones prennent la nouvelle version.
3. **Commit changes**. La mise à jour apparaît à la deuxième ouverture de l'application.
