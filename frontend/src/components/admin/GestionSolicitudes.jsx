import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const API_BASE_URL = 'http://localhost:4000/api';
const ESTADOS = ['Pendiente', 'Contactado', 'En Proceso', 'Cerrado (Éxito)', 'Cerrado (Fallo)'];

const GestionSolicitudes = () => {
  const { token } = useAuth();
  
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);

  const config = { headers: { Authorization: `Bearer ${token}` } };
  
  const mostrarMensaje = (tipo, mensaje) => {
    if (tipo === 'exito') { setMensajeExito(mensaje); setError(null); }
    else { setError(mensaje); setMensajeExito(null); }
    setTimeout(() => { setMensajeExito(null); setError(null); }, 4000);
  };
  
  const obtenerClaseEstado = (estado) => {
    switch (estado) {
      case 'Pendiente': return 'bg-yellow-600';
      case 'Contactado': return 'bg-blue-600';
      case 'En Proceso': return 'bg-purple-600';
      case 'Cerrado (Éxito)': return 'bg-green-600';
      case 'Cerrado (Fallo)': return 'bg-red-600';
      default: return 'bg-gray-500';
    }
  };

  const parseServicios = (json) => {
    try {
        const servicios = typeof json === 'string' ? JSON.parse(json) : json;
        if (Array.isArray(servicios) && servicios.length > 0) {
            return servicios.map(s => s.nombre).join(', ');
        }
        return 'Sin servicios';
    } catch (e) { return 'Error datos'; }
  };

  const fetchSolicitudes = async () => {
    setCargando(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/solicitudes`, config);
      setSolicitudes(res.data);
    } catch (err) {
      mostrarMensaje('error', 'Error al cargar solicitudes.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { fetchSolicitudes(); }, []);

  const manejarActualizacionEstado = async (id, nuevoEstado) => {
    try {
      await axios.put(`${API_BASE_URL}/solicitudes/estado/${id}`, { nuevoEstado }, config);
      setSolicitudes(prev => prev.map(s => s.id === id ? { ...s, estado: nuevoEstado } : s));
      mostrarMensaje('exito', 'Estado actualizado.');
    } catch (err) {
      mostrarMensaje('error', 'Error al actualizar.');
    }
  };

  const manejarEliminacion = async (id) => {
    if (!window.confirm('¿Eliminar solicitud?')) return;
    try {
        await axios.delete(`${API_BASE_URL}/solicitudes/${id}`, config);
        setSolicitudes(prev => prev.filter(s => s.id !== id));
        mostrarMensaje('exito', 'Solicitud eliminada.');
    } catch (err) {
        mostrarMensaje('error', 'Error al eliminar.');
    }
  };

  return (
    <div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-2xl">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-yellow-500 mb-6 border-b border-gray-700 pb-3">
        Gestión de Solicitudes
      </h2>

      
      {cargando && <p className="text-center text-yellow-500">Cargando...</p>}

      <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
          {solicitudes.map((sol) => (
            <div key={sol.id} className="bg-gray-900 p-4 rounded-lg border border-gray-700 flex flex-col justify-between h-full hover:border-yellow-500/50 transition-colors">
                <div>
                    <div className="flex justify-between mb-2">
                        <span className="text-white font-bold text-sm">#{sol.id}</span>
                        <span className="text-gray-400 text-xs">{new Date(sol.fecha_solicitud).toLocaleDateString()}</span>
                    </div>
                    <p className="text-yellow-500 font-semibold mb-1 text-sm truncate" title={sol.email || sol.telefono}>
                        {sol.email || sol.telefono}
                    </p>
                    <p className="text-gray-400 text-xs mb-3 line-clamp-2 h-8" title={parseServicios(sol.servicios_json)}>
                        {parseServicios(sol.servicios_json)}
                    </p>
                </div>
                
                <div>
                    <p className="text-green-400 font-bold text-lg mb-3">${parseFloat(sol.precio_final).toFixed(2)}</p>
                    
                    <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                        <select 
                            value={sol.estado} 
                            onChange={(e) => manejarActualizacionEstado(sol.id, e.target.value)}
                            className={`flex-1 rounded px-2 py-1.5 text-white text-xs ${obtenerClaseEstado(sol.estado)} border-none cursor-pointer focus:ring-1 focus:ring-yellow-500`}
                        >
                            {ESTADOS.map(st => <option key={st} value={st} className="bg-gray-800">{st}</option>)}
                        </select>
                        <button 
                            onClick={() => manejarEliminacion(sol.id)} 
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded transition text-xs font-bold"
                            title="Eliminar"
                        >
                          X
                            <i className="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
          ))}
      </div>
      {!cargando && solicitudes.length === 0 && <p className="text-center text-gray-500 mt-10">No hay solicitudes.</p>}
    </div>
  );
}

export default GestionSolicitudes;