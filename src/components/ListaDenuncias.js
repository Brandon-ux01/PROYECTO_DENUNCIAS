import React from 'react';  
import { motion, AnimatePresence } from 'framer-motion';  
import { AlertTriangle, CheckCircle2, Clock, MapPin } from 'lucide-react';  
import { filtrarDenuncias } from '../utils/ayudantes';  

const ListaDenuncias = ({ denuncias, filtro }) => {  
  const filtradas = filtrarDenuncias(denuncias, filtro);  

  const obtenerIconoEstado = (estado) => {  
    switch (estado) {  
      case 'resuelta': return <CheckCircle2 className="w-5 h-5 text-green-600" />;  
      case 'en_revision': return <Clock className="w-5 h-5 text-yellow-600" />;  
      default: return <AlertTriangle className="w-5 h-5 text-red-600" />;  
    }  
  };  

  if (filtradas.length === 0) {  
    return (  
      <motion.div  
        className="text-center py-12"  
        initial={{ opacity: 0 }}  
        animate={{ opacity: 1 }}  
      >  
        <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-4" />  
        <p className="text-gray-500">No hay denuncias que mostrar. ¡Reporta una!</p>  
      </motion.div>  
    );  
  }  

  return (  
    <AnimatePresence>  
      <div className="space-y-4">  
        {filtradas.map((denuncia, index) => (  
          <motion.div  
            key={denuncia.id}  
            className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"  
            initial={{ opacity: 0, y: 20 }}  
            animate={{ opacity: 1, y: 0 }}  
            exit={{ opacity: 0, y: -20 }}  
            transition={{ delay: index * 0.05 }}  
          >  
            <div className="flex items-start gap-4">  
              <div className="flex-shrink-0 mt-1">  
                {obtenerIconoEstado(denuncia.estado)}  
              </div>  

              <div className="flex-1">  
                <h3 className="text-lg font-semibold text-gray-900">{denuncia.titulo}</h3>  
                <p className="text-gray-600 mt-1">{denuncia.descripcion}</p>  
                <div className="flex items-center gap-2 mt-3 text-sm text-gray-500">  
                  <MapPin className="w-4 h-4" />  
                  {denuncia.ubicacion.lat}, {denuncia.ubicacion.lng}  
                </div>  
                <div className="flex items-center gap-2 mt-2">  
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Por {denuncia.usuario}</span>  
                  <span className="text-xs text-gray-500">{denuncia.fecha.toLocaleDateString()}</span>  
                </div>  
              </div>  

              {denuncia.foto && (  
                <img src={denuncia.foto} alt={denuncia.titulo} className="w-24 h-24 object-cover rounded-xl flex-shrink-0" />  
              )}  
            </div>  
          </motion.div>  
        ))}  
      </div>  
    </AnimatePresence>  
  );  
};  

export default ListaDenuncias;