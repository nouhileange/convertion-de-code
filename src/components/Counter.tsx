import React, { Component } from 'react';

// Interface pour typer le state du composant.
// `count` est un nombre et doit être initialisé à 0.
interface CounterState {
  count: number;
}

// Composant classe typé :
// - Props : `{}` (aucune prop attendue).
// - State : `CounterState` (définit la structure du state).
class Counter extends Component<{}, CounterState> {
  // Déclaration du state avec son type.
  // TypeScript infère automatiquement `CounterState` grâce à l'interface.
  state: CounterState = {
    count: 0,
  };

  // Méthode `increment` typée comme une arrow function pour :
  // 1. Conserver le contexte `this` (évite les erreurs de référence).
  // 2. TypeScript connaît le type de `this.state` grâce à `CounterState`.
  private pulseTimeout: NodeJS.Timeout | null = null;

  increment = (): void => {
    // Réinitialiser le timeout existant si présent
    if (this.pulseTimeout) {
      clearTimeout(this.pulseTimeout);
    }
    
    this.setState({
      count: this.state.count + 1, // `this.state.count` est de type `number`.
    });
    
    // Ajouter la classe pulse et la retirer après l'animation
    const countElement = document.querySelector('.Counter p');
    if (countElement) {
      countElement.classList.add('pulse');
      this.pulseTimeout = setTimeout(() => {
        countElement.classList.remove('pulse');
      }, 500);
    }
  };

  render(): JSX.Element {
    return (
      <div>
        {/* `this.state.count` est garanti d'être un number. */}
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
