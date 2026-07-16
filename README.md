# Projet React + TypeScript

Un projet de démonstration créant deux composants React convertis de JavaScript vers TypeScript.

## Structure du projet

```
react-ts-project/
├── src/
│   ├── components/
│   │   ├── Greeting.tsx    # Composant fonctionnel typé
│   │   └── Counter.tsx     # Composant classe typé
│   ├── App.tsx            # Application principale
│   ├── App.css            # Styles de l'application
│   ├── main.tsx           # Point d'entrée
│   └── index.css          # Styles globaux
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Composants

### 1. Greeting (Fonctionnel)
- **Fichier** : `src/components/Greeting.tsx`
- **Type** : Composant fonctionnel avec props typées
- **Interface** : `GreetingProps` avec `name: string`
- **Utilisation** : `<Greeting name="Jean" />`

### 2. Counter (Classe)
- **Fichier** : `src/components/Counter.tsx`
- **Type** : Composant classe avec state typé
- **Interface** : `CounterState` avec `count: number`
- **Fonctionnalité** : Bouton d'incrémentation
- **Utilisation** : `<Counter />`

## Commandes disponibles

| Commande | Description |
|----------|-------------|
| `npm install` | Installe les dépendances |
| `npm run dev` | Lance le serveur de développement (http://localhost:5173) |
| `npm run build` | Crée une version de production dans le dossier `dist/` |
| `npm run preview` | Prévisionne la build de production |

## Technologies utilisées

- **React** 18+
- **TypeScript** 5+
- **Vite** (pour le bundling)
- **ESLint** (pour le linting)

## Comment exécuter

1. Naviguer vers le dossier du projet : `cd react-ts-project`
2. Exécuter `npm install` pour installer les dépendances
3. Exécuter `npm run dev` pour lancer l'application en mode développement
4. Ouvrir http://localhost:5173 dans votre navigateur

## Points clés de la conversion TypeScript

### Pour Greeting.tsx
- Ajout de l'interface `GreetingProps` pour typer les props
- Typage du composant avec `React.FC<GreetingProps>`
- `name` est maintenant garantie d'être un `string`

### Pour Counter.tsx
- Ajout de l'interface `CounterState` pour typer le state
- Typage du composant avec `Component<{}, CounterState>`
- Méthode `increment` typée avec `(): void`
- Utilisation d'une arrow function pour conserver le contexte `this`

## Auteur

Créé avec Mistral Vibe - Conversion JavaScript vers TypeScript
