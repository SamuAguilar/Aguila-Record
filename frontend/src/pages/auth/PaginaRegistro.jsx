
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import MusicWaves from '../../components/common/MusicWaves';

const API_BASE_URL = 'http://localhost:4000/api';

const PaginaRegistro = () => {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [apodo, setApodo] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState(''); // Nuevo estado

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);
    setMensajeExito(null);

    // VALIDACIÓN DE COINCIDENCIA DE CONTRASEÑAS
    if (password !== confirmarPassword) {
      setError('Error: La contraseña y la confirmación no coinciden.');
      setCargando(false);
      return;
    }
    
    //  Ejecutar la petición al Backend
    try {
      await axios.post(`${API_BASE_URL}/auth/registrar`, {
        nombre,
        apellido,
        apodo,
        email,
        password, 
      });

      setMensajeExito('¡Registro exitoso! Por favor, verifica tu correo electrónico para activar tu cuenta.');
      
      // Redirigir al login después de un éxito
      setTimeout(() => {
        navigate('/iniciar-sesion', { state: { message: '¡Registro exitoso! Por favor, inicia sesión.' } });
      }, 3000);

    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.mensaje || 'Error desconocido al registrar.');
      } else {
        setError('No se pudo conectar con el servidor.');
      }
    } finally {
      setCargando(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <MusicWaves />
      {/* Contenedor principal */}
      <div className="w-full max-w-lg bg-gray-800 shadow-2xl rounded-lg p-8">
        
        <h1 className="text-3xl font-extrabold text-center text-yellow-500 mb-2">
          Crear Cuenta
        </h1>
        
        <p className="text-center text-gray-400 mb-6 border-b border-gray-700 pb-3">
            Únete a la comunidad de Águila Récords.
        </p>

        {/* Mensajes de estado */}
        {error && (
            <div className="bg-red-700 text-white p-3 rounded-lg mb-4 text-center font-medium">
                {error}
            </div>
        )}
        {mensajeExito && (
            <div className="bg-green-600 text-white p-3 rounded-lg mb-4 text-center font-medium">
                {mensajeExito}
            </div>
        )}

        {/* FORMULARIO */}
        <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Campo Nombre */}
            <div className="grupo-control">
                <label htmlFor="nombre" className="block text-sm font-medium text-gray-300">Nombre *</label>
                <input 
                    type="text" 
                    id="nombre" 
                    value={nombre} 
                    onChange={(e) => setNombre(e.target.value)} 
                    required 
                    className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                    placeholder="Tu nombre"
                />
            </div>

            {/* Campo Apellido */}
            <div className="grupo-control">
                <label htmlFor="apellido" className="block text-sm font-medium text-gray-300">Apellido *</label>
                <input 
                    type="text" 
                    id="apellido" 
                    value={apellido} 
                    onChange={(e) => setApellido(e.target.value)} 
                    required 
                    className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                    placeholder="Tu apellido"
                />
            </div>
            
            {/* Campo Apodo */}
            <div className="grupo-control">
                <label htmlFor="apodo" className="block text-sm font-medium text-gray-300">Apodo (Nombre artístico)</label>
                <input 
                    type="text" 
                    id="apodo" 
                    value={apodo} 
                    onChange={(e) => setApodo(e.target.value)} 
                    className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                    placeholder="Ej: 'El Águila'"
                />
            </div>
            
            {/* Campo Email */}
            <div className="grupo-control">
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email *</label>
                <input 
                    type="email" 
                    id="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                    placeholder="tu.correo@ejemplo.com"
                />
            </div>
            
            {/* Campo Contraseña */}
            <div className="grupo-control">
                <label htmlFor="password" className="block text-sm font-medium text-gray-300">Contraseña *</label>
                <input 
                    type="password" 
                    id="password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                    placeholder="Mínimo 8 caracteres"
                />
            </div>

            {/* Campo Confirmar Contraseña*/}
            <div className="grupo-control">
                <label htmlFor="confirmarPassword" className="block text-sm font-medium text-gray-300">Confirmar Contraseña *</label>
                <input 
                    type="password" 
                    id="confirmarPassword" 
                    value={confirmarPassword} 
                    onChange={(e) => setConfirmarPassword(e.target.value)} 
                    required 
                    className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                    placeholder="Repite la contraseña"
                />
            </div>
            
            {/* Botón de Registro */}
            <button 
                type="submit" 
                disabled={cargando} 
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
            >
                {cargando ? 'Registrando...' : 'Registrarme'}
            </button>
            
        </form>
        
        <div className="text-center mt-6">
            <Link 
                to="/iniciar-sesion" 
                className="text-sm text-yellow-500 hover:text-yellow-400 transition-colors font-semibold"
            >
                ¿Ya tienes una cuenta? Inicia sesión aquí.
            </Link>
        </div>
      </div>
    </div>
  );
};

export default PaginaRegistro;