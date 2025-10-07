import React from 'react';
import Denuncias from './paginas/Denuncias';
import './estilos/App.css';

function App() {
  return (
    <div className="app-container">
      <header className="encabezado">
        <h1>Denuncia Ciudadana de Problemas Urbanos</h1>
      </header>

      <main>
        <Denuncias />
      </main>
    </div>
  );
}

export default App;
