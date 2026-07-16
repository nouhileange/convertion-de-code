import React from 'react';

// Interface pour typer les props du composant.
// `name` est requis et doit être une chaîne de caractères.
interface GreetingProps {
  name: string;
}

// Composant fonctionnel typé avec `React.FC` (Functional Component)
// et l'interface `GreetingProps` pour les props.
// `React.FC<GreetingProps>` est optionnel (on peut aussi utiliser `({ name }: GreetingProps)` directement).
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Affichage du message avec la prop `name` (garantie d'être un string).
  return <div>Bonjour, {name} !</div>;
};

export default Greeting;
