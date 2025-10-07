import React, { useState } from 'react';  
import { motion } from 'framer-motion';  
import { Plus, Camera, MapPin, Upload } from 'lucide-react';  

const FormularioDenuncia = ({ onAgregarDenuncia }) => {  
  const [titulo, setTitulo] = useState('');  
  const [descripcion, setDescripcion] = useState('');  
  const [foto, setFoto] = useState('');  
  const [ubicacion, setUbicacion] = useState({ lat: '', lng: '' });  

  const manejarUbicacion = () => {  
    navigator.geolocation.getCurrentPosition(  
      (pos) => {  
        setUbicacion({ lat: pos.coords.latitude, lng: pos.coords.longitude });  
      },  
      () => alert('No se pudo obtener la ubicación')  
    );  
  };  

  const manejarSubmit = (e) => {  
    e.preventDefault();  
    if (titulo && descripcion) {  
      onAgregarDenuncia({ titulo, descripcion, foto, ubicacion, estado: 'pendiente', fecha: new Date(), usuario: 'Usuario Actual' });  
      setTitulo('');  
      setDescripcion('');  
      setFoto('');  
      setUbicacion({ lat: '', lng: '' });  
    }  
  };  

  return (  
    <motion.form  
      onSubmit={manejarSubmit}  
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 space-y-6 shadow-xl"  
      initial={{ opacity: 0, scale: 0.95 }}  
      animate={{ opacity: 1, scale: 1 }}  
      transition={{ duration: 0.4 }}  
    >  
      <h2 className="text-2xl font-bold text-gray-900 text-center">Reporta un Problema</h2>  

      <input  
        type="text"  
        placeholder="Título del problema (ej: Bache en calle X)"  
        value={titulo}  
        onChange={(e) => setTitulo(e.target.value)}  
        className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
        required  
      />  

      <textarea  
        placeholder="Describe el problema con detalles..."  
        value={descripcion}  
        onChange={(e) => setDescripcion(e.target.value)}  
        rows="4"  
        className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"  
        required  
      />  

      <div className="flex gap-4">  
        <motion.button  
          type="button"  
          onClick={manejarUbicacion}  
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl hover:bg-gray-100 transition-colors"  
          whileHover={{ scale: 1.02 }}  
        >  
          <MapPin className="w-5 h-5 text-gray-600" />  
          <span>{ubicacion.lat ? `Ubicación: ${ubicacion.lat}, ${ubicacion.lng}` : 'Obtener ubicación'}</span>  
        </motion.button>  

        <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl hover:bg-gray-100 cursor-pointer transition-colors">  
          <Camera className="w-5 h-5 text-gray-600" />  
          <span>Foto</span>  
          <input  
            type="file"  
            accept="image/*"  
            onChange={(e) => setFoto(URL.createObjectURL(e.target.files[0]))}  
            className="hidden"  
          />  
        </label>  
      </div>  

      {foto && <img src={foto} alt="Vista previa" className="w-full h-48 object-cover rounded-2xl" />}  

      <motion.button  
        type="submit"  
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all"  
        whileHover={{ scale: 1.02 }}  
        whileTap={{ scale: 0.98 }}  
      >  
        <Upload className="w-5 h-5 inline mr-2" />  
        Enviar Denuncia  
      </motion.button>  
    </motion.form>  
  );  
};  

export default FormularioDenuncia;