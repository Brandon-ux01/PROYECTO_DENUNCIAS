import React, { useState } from 'react';  
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';  
import { motion } from 'framer-motion';  
import Encabezado from './components/Encabezado';  
import PiePagina from './components/PiePagina';  
import Inicio from './pages/Inicio';  
import Denuncias from './pages/Denuncias';  
import Administracion from './pages/Administracion';  
import AcercaDe from './pages/AcercaDe';  
import { denunciasIniciales } from './mock/denuncias';  
import './styles.css';  

const App = () => {  
  const [denuncias, setDenuncias] = useState(denunciasIniciales);  
  const [esAdmin] = useState(true); // Mock para demo, en real usaría auth  

  return (  
    <Router>  
      <div className="flex flex-col min-h-screen">  
        <Encabezado esAdmin={esAdmin} />  

        <main className="flex-grow">  
          <Routes>  
            <Route path="/" element={<Inicio denuncias={denuncias} setDenuncias={setDenuncias} />} />  
            <Route path="/denuncias" element={<Denuncias denuncias={denuncias} />} />  
            <Route path="/administracion" element={<Administracion denuncias={denuncias} setDenuncias={setDenuncias} />} />  
            <Route path="/acerca" element={<AcercaDe />} />  
          </Routes>  
        </main>  

        <PiePagina />  
      </div>  
    </Router>  
  );  
};  

export default App;