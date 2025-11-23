import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const API_BASE_URL = 'http://localhost:4000/api';

const GestionServicios = () => {
  const { token } = useAuth();

  const [servicios, setServicios] = useState([]);
  const [datosForm, setDatosForm] = useState({ 
    id: null, 
    nombre: '', 
    descripcion: '', 
    precio: '',
    activo: true
  });
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);
  
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  
  const mostrarMensaje = (tipo, mensaje) => {
    if (tipo === 'exito') {
      setMensajeExito(mensaje);
      setError(null);
    } else {
      setError(mensaje);
      setMensajeExito(null);
    }
    setTimeout(() => {
      setMensajeExito(null);
      setError(null);
    }, 4000);
  };

  const fetchServicios = async () => {
    setCargando(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/servicios/todos`, config); 
      setServicios(res.data);
    } catch (err) {
      mostrarMensaje('error', 'Error al cargar los servicios.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setDatosForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const resetForm = () => {
    setDatosForm({ id: null, nombre: '', descripcion: '', precio: '', activo: true });
  };

  const iniciarEdicion = (servicio) => {
    setDatosForm({
        id: servicio.id,
        nombre: servicio.nombre,
        descripcion: servicio.descripcion,
        precio: servicio.precio.toString(),
        activo: servicio.activo
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    
    const isEditing = datosForm.id !== null;
    const url = isEditing 
        ? `${API_BASE_URL}/servicios/${datosForm.id}` 
        : `${API_BASE_URL}/servicios/crear`;
        
    const method = isEditing ? 'put' : 'post';
    const dataToSend = { ...datosForm, precio: parseFloat(datosForm.precio) };

    try {
      await axios[method](url, dataToSend, config);
      mostrarMensaje('exito', `Servicio ${isEditing ? 'actualizado' : 'creado'} con éxito.`);
      resetForm();
      fetchServicios(); 
    } catch (err) {
      mostrarMensaje('error', err.response?.data?.mensaje || `Error al ${isEditing ? 'actualizar' : 'crear'} el servicio.`);
    } finally {
      setCargando(false);
    }
  };

  const manejarEliminacion = async (id, nombre) => {
    if (!window.confirm(`¿Eliminar servicio "${nombre}"?`)) return;
    
    setCargando(true);
    try {
      await axios.delete(`${API_BASE_URL}/servicios/${id}`, config);
      mostrarMensaje('exito', `Servicio eliminado.`);
      fetchServicios();
    } catch (err) {
      mostrarMensaje('error', 'Error al eliminar.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl">
      <h2 className="text-3xl font-extrabold text-yellow-500 mb-6 border-b border-gray-700 pb-3">
        Gestión de Servicios
      </h2>

      {mensajeExito && <div className="bg-green-900 text-white p-3 rounded mb-4 text-center">{mensajeExito}</div>}
      {error && <div className="bg-red-900 text-white p-3 rounded mb-4 text-center">{error}</div>}

      <div className="bg-gray-900 p-6 rounded-lg mb-8 border border-gray-700">
        <h3 className="text-xl font-bold text-white mb-4">
          {datosForm.id ? 'Editar Servicio' : 'Crear Nuevo Servicio'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-300">Nombre</label>
              <input type="text" name="nombre" value={datosForm.nombre} onChange={handleChange} required className="w-full p-2 bg-gray-700 text-white rounded border border-gray-600" />
            </div>
            <div>
              <label className="block text-sm text-gray-300">Precio ($)</label>
              <input type="number" name="precio" value={datosForm.precio} onChange={handleChange} required step="0.01" className="w-full p-2 bg-gray-700 text-white rounded border border-gray-600" />
            </div>
            <div className="flex items-end pb-2">
                <label className="flex items-center space-x-2 text-gray-300 cursor-pointer">
                    <input type="checkbox" name="activo" checked={datosForm.activo} onChange={handleChange} className="form-checkbox h-5 w-5 text-yellow-500 bg-gray-700 border-gray-600 rounded" />
                    <span>Activo (Visible)</span>
                </label>
            </div>
          </div>
            <div>
              <label className="block text-sm text-gray-300">Descripción</label>
              <textarea name="descripcion" value={datosForm.descripcion} onChange={handleChange} required rows="2" className="w-full p-2 bg-gray-700 text-white rounded border border-gray-600"></textarea>
            </div>
          <div className="flex space-x-3">
            <button type="submit" disabled={cargando} className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold rounded transition disabled:opacity-50">
              {cargando ? 'Guardando...' : datosForm.id ? 'Actualizar' : 'Crear'}
            </button>
            {datosForm.id && (
              <button type="button" onClick={resetForm} disabled={cargando} className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded transition">
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LISTA DE SERVICIOS*/}

      <h3 className="text-2xl font-bold text-white mb-4 mt-8">Servicios Existentes</h3>

      {cargando && <p className="text-yellow-500 text-center">Cargando...</p>}
      
      {!cargando && servicios.length > 0 && (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {servicios.map((servicio) => (
            <div key={servicio.id} className="bg-gray-900 p-4 rounded-lg flex flex-col justify-between h-full border border-gray-700 hover:border-yellow-500/50 transition duration-200">
                <div className="mb-3">
                    <div className="flex justify-between items-start mb-2">
                         <h4 className="text-lg font-bold text-yellow-500 truncate pr-2" title={servicio.nombre}>
                            {servicio.nombre}
                        </h4>
                        <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold tracking-wide ${servicio.activo ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                            {servicio.activo ? 'Activo' : 'Inactivo'}
                        </span>
                    </div>
                    <p className="text-gray-400 text-xs line-clamp-3 h-10" title={servicio.descripcion}>{servicio.descripcion}</p>
                </div>

                <div className="flex justify-between items-end mt-2">
                    <p className="text-xl font-extrabold text-white">
                        ${parseFloat(servicio.precio).toFixed(2)}
                    </p>
                    <div className="flex space-x-2">
                        <button onClick={() => iniciarEdicion(servicio)} className="text-blue-400 hover:text-blue-300 text-sm font-medium">Editar</button>
                        <button onClick={() => manejarEliminacion(servicio.id, servicio.nombre)} className="text-red-400 hover:text-red-300 text-sm font-medium">Eliminar</button>
                    </div>
                </div>
            </div>
          ))}
        </div>
      )}

    </div>
);
}

export default GestionServicios;
