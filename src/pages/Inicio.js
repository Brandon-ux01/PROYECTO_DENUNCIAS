import React from 'react';  
import { motion } from 'framer-motion';  
import { AlertTriangle, MapPin, Camera } from 'lucide-react';  
import FormularioDenuncia from '../components/FormularioDenuncia';  
import ListaDenuncias from '../components/ListaDenuncias';  
import { denunciasIniciales } from '../mock/denuncias';  
import { generarIdUnico } from '../utils/ayudantes';  

const Inicio = ({ denuncias, setDenuncias }) => {  
  const manejarAgregar = (nuevaDenuncia) => {  
    setDenuncias(prev => [{ ...nuevaDenuncia, id: generarIdUnico() }, ...prev]);  
  };  

  return (  
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">  
      <div className="container mx-auto px-4 max-w-4xl">  
        <motion.div  
          className="text-center mb-12"  
          initial={{ opacity: 0, y: 20 }}  
          animate={{ opacity: 1, y: 0 }}  
          transition={{ duration: 0.6 }}  
        >  
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">  
            Reporta Problemas Urbanos  
          </h1>  
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">  
            Ayuda a mejorar tu ciudad denunciando incidencias con fotos y ubicación. ¡Tu voz cuenta!  
          </p>  
        </motion.div>  

        <FormularioDenuncia onAgregarDenuncia={manejarAgregar} />  

        <div className="mt-12">  
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Denuncias Recientes</h2>  
          <ListaDenuncias denuncias={denuncias} filtro="todas" />  
        </div>  
      </div>  
    </div>  
  );  
};  

export default Inicio;