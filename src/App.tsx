import Greeting from './components/Greeting';
import Counter from './components/Counter';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Projet React + TypeScript</h1>
        
        {/* Composant Greeting avec une prop name typée (string) */}
        <section>
          <h2>
            Composant Greeting
            <span className="component-badge">Fonctionnel</span>
          </h2>
          <div className="Greeting-container">
            <div className="Greeting"><Greeting name="Jean" /></div>
            <div className="Greeting"><Greeting name="Marie" /></div>
          </div>
        </section>
        
        {/* Composant Counter avec state typé */}
        <section>
          <h2>
            Composant Counter
            <span className="component-badge">Classe</span>
          </h2>
          <div className="Counter">
            <Counter />
          </div>
        </section>
        
        <section>
          <h2>Deuxième instance de Counter</h2>
          <div className="Counter">
            <Counter />
          </div>
        </section>
      </header>
    </div>
  );
}

export default App;
