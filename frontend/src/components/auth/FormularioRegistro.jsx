import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const FormularioRegistro = () => {
  const navigate = useNavigate();

  // Estado para manejar los datos del formulario
  const [datosForm, setDatosForm] = useState({
    nombre: '',
    apellido: '',
    apodo: '',
    email: '',
    contrasena: '',
    confirmarContrasena: '',
  });

  const [error, setError] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);
  const [cargando, setCargando] = useState(false);

  // URL base de tu backend 
  const API_URL = 'http://localhost:4000/api/auth'; 

  const manejarCambio = (e) => {
    setDatosForm({
      ...datosForm,
      [e.target.name]: e.target.value,
    });
    setError(null); 
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError(null);
    setMensajeExito(null);

    // Validación de Contraseñas
    if (datosForm.contrasena !== datosForm.confirmarContrasena) {
      setError('Las contraseñas no coinciden.');
      setCargando(false);
      return;
    }

    // Datos a enviar 
    const { confirmarContrasena, ...datosEnvio } = datosForm;

    try {
      // Llamada a la API de registro
      const respuesta = await axios.post(`${API_URL}/registrar`, datosEnvio);

      // Manejo de éxito
      setMensajeExito(respuesta.data.mensaje);


      setTimeout(() => {
        navigate('/iniciar-sesion'); 
      }, 3000);

    } catch (err) {
      // Manejo de errores de la API 
      const mensajeError = err.response?.data?.mensaje || 'Error de conexión con el servidor.';
      setError(mensajeError);
    } finally {
      setCargando(false);
    }
  };

  return (
    <form onSubmit={manejarEnvio} className="space-y-6">
      
      {/* Mensajes de feedback */}
      {error && (
        <div className="bg-red-900 border border-red-700 text-red-300 p-3 rounded-md text-sm">
          {error}
        </div>
      )}
      {mensajeExito && (
        <div className="bg-green-900 border border-green-700 text-green-300 p-3 rounded-md text-sm">
          {mensajeExito}
        </div>
      )}

      {/* CAMPOS DE PERFIL */}
      <div className="flex space-x-4">
        <div className="flex-1">
          <label htmlFor="nombre" className="block text-sm font-medium text-gray-300 mb-1">Nombre</label>
          <input id="nombre" name="nombre" type="text" required onChange={manejarCambio} value={datosForm.nombre}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-yellow-500"
          />
        </div>
        <div className="flex-1">
          <label htmlFor="apellido" className="block text-sm font-medium text-gray-300 mb-1">Apellido</label>
          <input id="apellido" name="apellido" type="text" required onChange={manejarCambio} value={datosForm.apellido}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-yellow-500"
          />
        </div>
      </div>
      <div>
        <label htmlFor="apodo" className="block text-sm font-medium text-gray-300 mb-1">Apodo/Nombre Artístico</label>
        <input id="apodo" name="apodo" type="text" onChange={manejarCambio} value={datosForm.apodo}
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-yellow-500"
        />
      </div>


      {/* CAMPOS DE AUTENTICACIÓN*/}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Correo Electrónico</label>
        <input id="email" name="email" type="email" required onChange={manejarCambio} value={datosForm.email}
          className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-yellow-500"
        />
      </div>

      <div className="flex space-x-4">
        <div className="flex-1">
          <label htmlFor="contrasena" className="block text-sm font-medium text-gray-300 mb-1">Contraseña</label>
          <input id="contrasena" name="contrasena" type="password" required minLength="6" onChange={manejarCambio} value={datosForm.contrasena}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-yellow-500"
          />
        </div>
        <div className="flex-1">
          <label htmlFor="confirmarContrasena" className="block text-sm font-medium text-gray-300 mb-1">Confirmar Contraseña</label>
          <input id="confirmarContrasena" name="confirmarContrasena" type="password" required onChange={manejarCambio} value={datosForm.confirmarContrasena}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-yellow-500"
          />
        </div>
      </div>

      {/* Botón de envío */}
      <div>
        <button
          type="submit"
          disabled={cargando}
          className={`w-full ${cargando ? 'opacity-70 cursor-not-allowed' : ''} btn-primario transition-all`} 
        >
          {cargando ? 'Registrando...' : 'Registrarme'}
        </button>
      </div>
    </form>
  );
};

export default FormularioRegistro;