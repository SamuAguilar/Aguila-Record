
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { useAuth } from '../../contexts/AuthContext'; 

const FormularioLogin = () => {
  // Usar el hook de autenticación para acceder a la función de login
  const { iniciarSesion } = useAuth();
  
  // Hook para la navegación programática
  const navigate = useNavigate(); 

  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);


  const manejarEnvio = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);

    // Llama a la función de iniciarSesion del contexto
    const resultado = await iniciarSesion(email, contrasena);

    if (resultado.success) {
      if (resultado.rol === 'Administrador') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/perfil');
      }
    } else {
      setError(resultado.error);
    }
    
    setCargando(false);
  };

  return (

    <form onSubmit={manejarEnvio} className="space-y-6">
      
      {/* Mensajo de Error */}
      {error && (
        <div className="bg-red-900 border border-red-700 text-red-300 p-3 rounded-md text-sm">
          {error}
        </div>
      )}

      {/* Campo email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
          Correo Electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Campo Contraseña */}
      <div>
        <label htmlFor="contrasena" className="block text-sm font-medium text-gray-300 mb-1">
          Contraseña
        </label>
        <input
          id="contrasena"
          name="contrasena"
          type="password"
          required
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
        />
      </div>

      {/* Botón de envío */}
      <div>
        <button
          type="submit"
          disabled={cargando}
          className={`w-full ${cargando ? 'opacity-70 cursor-not-allowed' : ''} btn-primario transition-all`} 
        >
          {cargando ? 'Iniciando...' : 'Iniciar Sesión'}
        </button>
      </div>

      {/* Enlace para restablecer contraseña */}
      <div className="text-right">
        <a href="#" className="text-sm text-gray-500 hover:text-gray-400">
          ¿Olvidaste tu contraseña?
        </a>
      </div>
    </form>
  );
};

export default FormularioLogin;