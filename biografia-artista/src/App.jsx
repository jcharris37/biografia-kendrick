import { useState } from 'react';
import Inicio from './components/Inicio';
import Navbar from './components/Navbar';
import Timeline from './components/Timeline';
import Biografia from './components/Biografia';
import Galeria from './components/Galeria';
import Contacto from './components/Contacto';
import Logros from './components/Logros';

function App() {
  const [seccionActiva, setSeccionActiva] = useState('inicio');

  return (
    <>
      <Navbar seccionActiva={seccionActiva} onNavegar={setSeccionActiva} />
      <div className="main-content">
        {seccionActiva === 'inicio' && <Inicio onNavegar={setSeccionActiva} />}
        {seccionActiva === 'timeline' && <Timeline />}
        {seccionActiva === 'biografia' && <Biografia />}
        {seccionActiva === 'galeria' && <Galeria />}
        {seccionActiva === 'contacto' && <Contacto />}
        {seccionActiva === 'logros' && <Logros />}
      </div>
    </>
  );
}

export default App;
