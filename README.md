# ♔ ChessAssist

<div align="center">

![ChessAssist Banner](https://img.shields.io/badge/ChessAssist-Votre%20Assistant%20d'Échecs%20Intelligent-amber?style=for-the-badge&logo=chess)

**Votre assistant d'échecs intelligent propulsé par l'IA**

[![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0.0-blue?style=flat-square&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.8-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Démo en direct](#) • [Fonctionnalités](#-fonctionnalités) • [Installation](#-installation) • [Utilisation](#-utilisation)

</div>

---

## 📋 Table des matières

- [À propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Installation](#-installation)
- [Utilisation](#-utilisation)
- [Architecture du projet](#-architecture-du-projet)
- [Moteur d'échecs](#-moteur-déchecs)
- [Captures d'écran](#-captures-décran)
- [Contribution](#-contribution)
- [Licence](#-licence)

---

## 🎯 À propos

**ChessAssist** est une application web moderne d'assistance aux échecs qui combine une interface utilisateur élégante avec un moteur d'IA puissant. Conçue pour les joueurs de tous niveaux, elle offre des suggestions de coups en temps réel, une analyse de position avancée et une expérience de jeu fluide.

### 🌟 Points forts

- 🤖 **IA intégrée** : Moteur d'échecs JavaScript avec algorithme Minimax optimisé
- 🎨 **Interface moderne** : Design glassmorphique avec animations fluides
- 🌓 **Mode sombre** : Basculez entre les thèmes clair et sombre
- ⚡ **Temps réel** : Suggestions de coups instantanées après chaque mouvement
- 📱 **Responsive** : Fonctionne parfaitement sur desktop, tablette et mobile
- ♟️ **Notation algébrique** : Support complet de la notation standard des échecs

---

## ✨ Fonctionnalités

### 🎮 Fonctionnalités de jeu

- **Sélection de couleur** : Choisissez de jouer avec les blancs ou les noirs
- **Échiquier interactif** : Cliquez et déplacez les pièces avec des indicateurs visuels
- **Coups légaux** : Affichage des mouvements possibles pour chaque pièce
- **Validation automatique** : Seuls les coups légaux sont acceptés
- **Détection de fin de partie** : Échec et mat, pat, match nul

### 🤖 Assistant IA

- **Suggestions intelligentes** : L'IA analyse la position et suggère le meilleur coup
- **Analyse en profondeur** : Recherche jusqu'à 4 coups à l'avance (configurable)
- **Indicateurs visuels** : Les cases suggérées sont mises en surbrillance avec animation
- **Calcul asynchrone** : L'interface reste fluide pendant l'analyse

### 📊 Fonctionnalités avancées

- **Historique des coups** : Visualisez tous les coups joués en notation algébrique
- **Saisie manuelle** : Entrez les coups adverses en notation standard (e4, Nf3, O-O)
- **Réinitialisation rapide** : Recommencez une nouvelle partie à tout moment
- **État du jeu** : Affichage des échecs, échecs et mat, et autres statuts

### 🎨 Interface utilisateur

- **Animations Framer Motion** : Transitions fluides et micro-interactions
- **Design glassmorphique** : Effets de verre dépoli et arrière-plans flous
- **Gradients dynamiques** : Couleurs vibrantes et harmonieuses
- **Icônes React Icons** : Bibliothèque d'icônes moderne et cohérente
- **Thème adaptatif** : Mode clair/sombre avec transition douce

---

## 🛠️ Technologies utilisées

### Frontend

| Technologie | Version | Description |
|------------|---------|-------------|
| **Next.js** | 15.3.3 | Framework React avec rendu côté serveur et optimisations |
| **React** | 19.0.0 | Bibliothèque UI pour construire des interfaces interactives |
| **TypeScript** | 5.x | Typage statique pour un code plus robuste |
| **TailwindCSS** | 4.1.8 | Framework CSS utilitaire pour un design rapide |
| **Framer Motion** | 12.15.0 | Bibliothèque d'animations pour React |

### Logique d'échecs

| Bibliothèque | Version | Description |
|-------------|---------|-------------|
| **chess.js** | 1.4.0 | Bibliothèque complète pour les règles et la logique des échecs |

### Utilitaires

- **lucide-react** (0.511.0) - Icônes modernes
- **react-icons** (5.5.0) - Collection d'icônes populaires
- **clsx** (2.1.1) - Utilitaire pour les classes conditionnelles
- **tailwind-merge** (3.3.0) - Fusion intelligente des classes Tailwind
- **sonner** (2.0.4) - Notifications toast élégantes

---

## 🚀 Installation

### Prérequis

- **Node.js** : Version 18.x ou supérieure
- **npm**, **yarn**, **pnpm** ou **bun** : Gestionnaire de paquets

### Étapes d'installation

1. **Cloner le dépôt**

```bash
git clone https://github.com/emmanuelAlexis/chess-assist.git
cd chess-assist
```

2. **Installer les dépendances**

```bash
npm install
# ou
yarn install
# ou
pnpm install
# ou
bun install
```

3. **Lancer le serveur de développement**

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

4. **Ouvrir l'application**

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 📖 Utilisation

### Démarrage d'une partie

1. **Choisissez votre couleur** : Au lancement, sélectionnez si vous voulez jouer avec les blancs ou les noirs
2. **Jouez votre coup** : Cliquez sur une pièce pour voir ses mouvements possibles, puis cliquez sur la case de destination
3. **Recevez des suggestions** : Après chaque coup adverse, l'IA calcule automatiquement le meilleur coup pour vous

### Saisie manuelle des coups

Si vous jouez contre un adversaire physique :

1. Utilisez le champ **"Entrer un coup adverse"**
2. Tapez le coup en notation algébrique (exemples : `e4`, `Nf3`, `O-O`, `Qxd5`)
3. Cliquez sur **"Valider le coup"**
4. L'IA vous suggérera automatiquement une réponse

### Navigation

- **Mode sombre** : Cliquez sur l'icône en haut à droite pour basculer entre les thèmes
- **Nouvelle partie** : Cliquez sur le bouton "Nouvelle partie" pour réinitialiser l'échiquier
- **Historique** : Consultez tous les coups joués dans le panneau latéral

---

## 📁 Architecture du projet

```
next_front_startup_with_dark_mode/
├── public/                      # Fichiers statiques
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout principal de l'application
│   │   ├── page.tsx            # Page d'accueil avec logique de jeu
│   │   └── globals.css         # Styles globaux
│   ├── components/
│   │   ├── ChessBoard.tsx      # Composant échiquier interactif
│   │   ├── DarkModeToggle.tsx  # Bouton de basculement de thème
│   │   └── Inputs.tsx          # Composants de formulaire réutilisables
│   ├── lib/
│   │   └── chessEngine.ts      # Moteur d'IA avec algorithme Minimax
│   ├── hooks/                  # Hooks React personnalisés
│   └── providers/              # Contextes et providers React
├── package.json                # Dépendances et scripts
├── tsconfig.json              # Configuration TypeScript
├── tailwind.config.ts         # Configuration TailwindCSS
└── next.config.ts             # Configuration Next.js
```

### Composants clés

#### `page.tsx` - Logique principale du jeu

- Gestion de l'état du jeu avec `chess.js`
- Coordination entre l'interface et le moteur d'IA
- Gestion de l'historique des coups
- Détection de fin de partie

#### `ChessBoard.tsx` - Échiquier interactif

- Rendu visuel de l'échiquier
- Gestion des clics et des mouvements
- Affichage des coups possibles
- Mise en surbrillance des suggestions de l'IA
- Support de l'orientation (blanc en bas ou noir en bas)

#### `chessEngine.ts` - Moteur d'IA

- **Algorithme Minimax** avec élagage Alpha-Beta
- **Tables de transposition** pour optimiser les calculs
- **Quiescence search** pour éviter l'effet horizon
- **Piece-Square Tables (PST)** pour l'évaluation positionnelle
- **Move ordering** pour améliorer l'efficacité de l'élagage
- **Iterative deepening** pour des résultats progressifs

---

## 🧠 Moteur d'échecs

### Architecture du moteur

Le moteur d'échecs de ChessAssist utilise plusieurs techniques avancées :

#### 1. **Évaluation de position**

```typescript
// Valeurs des pièces
PAWN = 100, KNIGHT = 320, BISHOP = 330
ROOK = 500, QUEEN = 900, KING = 20000
```

- Évaluation matérielle basée sur les valeurs standard
- Bonus/malus positionnels via les Piece-Square Tables
- Détection automatique de la phase de jeu (milieu de partie vs finale)

#### 2. **Algorithme Minimax avec Alpha-Beta**

- Recherche en profondeur configurable (défaut : 4 coups)
- Élagage Alpha-Beta pour réduire l'espace de recherche
- Optimisation avec tables de transposition (mémoïsation)

#### 3. **Quiescence Search**

- Analyse des captures et promotions après la profondeur maximale
- Évite l'effet horizon (évaluations trompeuses)

#### 4. **Move Ordering**

- Priorise les captures et promotions
- Améliore l'efficacité de l'élagage Alpha-Beta
- Réduit le temps de calcul

#### 5. **Iterative Deepening**

- Recherche progressive de profondeur 1 à N
- Permet d'obtenir rapidement un coup raisonnable
- Améliore la qualité avec le temps disponible

### Performance

- **Profondeur 3** : ~0.5-1 seconde (rapide, bon pour le jeu casual)
- **Profondeur 4** : ~2-5 secondes (équilibré, recommandé)
- **Profondeur 5** : ~10-30 secondes (fort, pour l'analyse)

---

## 📸 Captures d'écran

### Écran de sélection de couleur

Interface d'accueil élégante avec choix de la couleur de jeu.

### Interface de jeu

Échiquier interactif avec panneau de contrôle et suggestions de l'IA.

### Mode sombre

Thème sombre avec gradients violets et effets glassmorphiques.

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment vous pouvez contribuer :

1. **Fork** le projet
2. **Créez** une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. **Committez** vos changements (`git commit -m 'Add some AmazingFeature'`)
4. **Push** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrez** une Pull Request

### Idées de contributions

- 🎨 Amélioration du design et des animations
- 🧠 Optimisation du moteur d'IA (profondeur, évaluation)
- 📊 Ajout de statistiques et d'analyses de partie
- 🌍 Internationalisation (support multilingue)
- ♟️ Modes de jeu supplémentaires (puzzles, entraînement)
- 📱 Amélioration de l'expérience mobile

---

## 📝 Scripts disponibles

```bash
# Développement avec Turbopack
npm run dev

# Build de production
npm run build

# Démarrer le serveur de production
npm run start

# Linter
npm run lint
```

---

## 🐛 Problèmes connus

- Le moteur d'IA peut être lent sur les appareils moins puissants à profondeur élevée
- Les animations peuvent être saccadées sur les navigateurs anciens

---

## 🔮 Roadmap

- [ ] Intégration de Stockfish via WebAssembly
- [ ] Mode multijoueur en ligne
- [ ] Analyse de partie avec graphiques
- [ ] Bibliothèque d'ouvertures
- [ ] Puzzles d'échecs quotidiens
- [ ] Système de notation ELO
- [ ] Sauvegarde des parties en PGN
- [ ] Replay de parties célèbres

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👨‍💻 Auteur

**Emmanuel Alexis**

- GitHub: [@emmanuelAlexis](https://github.com/emmanuelAlexis)
- Portfolio: [emmanueLAlexis-portfolio](https://emmanuel-portfolio-puce.vercel.app)

---

## 🙏 Remerciements

- [chess.js](https://github.com/jhlywa/chess.js) - Pour la logique d'échecs robuste
- [Next.js](https://nextjs.org/) - Pour le framework React performant
- [Framer Motion](https://www.framer.com/motion/) - Pour les animations fluides
- [TailwindCSS](https://tailwindcss.com/) - Pour le système de design utilitaire
- La communauté open-source pour l'inspiration et les ressources

---

<div align="center">

**Fait avec ♟️ et ❤️ par Emmanuel Alexis**

[⬆ Retour en haut](#-chessassist)

</div>
