
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import MusicWaves from '../../components/common/MusicWaves'; 

const SERVER_URL = 'http://localhost:4000'; 
const API_BASE_URL = 'http://localhost:4000/api';

const PaginaPerfil = () => {
  const { usuario, token, actualizarUsuarioState } = useAuth(); 
  
  const [historialSolicitudes, setHistorialSolicitudes] = useState([]);
  const [cargandoHistorial, setCargandoHistorial] = useState(true);
  const [errorHistorial, setErrorHistorial] = useState(null);
  
  // Estados para Edición de Perfil
  const [editando, setEditando] = useState(false);
  const [mensajePerfil, setMensajePerfil] = useState(null);
  const [cargandoPerfil, setCargandoPerfil] = useState(false);
  
  // Estado del formulario
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [apodo, setApodo] = useState('');
  const [archivoFoto, setArchivoFoto] = useState(null); 
  const [previewFoto, setPreviewFoto] = useState(null); 

  // Estados Contraseña
  const [passwordActual, setPasswordActual] = useState('');
  const [passwordNuevo, setPasswordNuevo] = useState('');
  const [passwordConfirmar, setPasswordConfirmar] = useState('');

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  // Cargar datos iniciales
  useEffect(() => {
      if (usuario) {
          setNombre(usuario.nombre || '');
          setApellido(usuario.apellido || '');
          setApodo(usuario.apodo || '');
      }
  }, [usuario]);

  // Obtener Historial
  useEffect(() => {
    const fetchHistorial = async () => {
      if (!token) return;
      setCargandoHistorial(true);
      setErrorHistorial(null);
      try {
        const res = await axios.get(`${API_BASE_URL}/solicitudes/usuario`, config); 
        setHistorialSolicitudes(res.data);
      } catch (err) {
        setErrorHistorial('Error al cargar historial.');
      } finally {
        setCargandoHistorial(false);
      }
    };
    fetchHistorial();
  }, [token]);

  //  HELPERS
  const formatearFecha = (fecha) => new Date(fecha).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
  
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

  const obtenerServiciosSeguro = (data) => {
      if (!data) return [];
      if (Array.isArray(data)) return data;
      if (typeof data === 'string') {
          try { return JSON.parse(data); } catch (e) { return []; }
      }
      return [];
  };

  const getFotoUrl = (path) => {
      if (!path) return null;
      if (path.startsWith('http')) return path; 
      return `${SERVER_URL}${path}`; 
  };

  //  MANEJADORES 
  const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
          setArchivoFoto(file);
          setPreviewFoto(URL.createObjectURL(file)); 
      }
  };

  const guardarCambios = async (e) => {
      e.preventDefault();
      setMensajePerfil(null);
      
      if (passwordNuevo) {
          if (passwordNuevo !== passwordConfirmar) {
              setMensajePerfil({ tipo: 'error', texto: 'Las nuevas contraseñas no coinciden.' });
              return;
          }
          if (!passwordActual) {
              setMensajePerfil({ tipo: 'error', texto: 'Debes ingresar tu contraseña actual para cambiarla.' });
              return;
          }
      }

      setCargandoPerfil(true);
      
      try {
          const formData = new FormData();
          formData.append('nombre', nombre);
          formData.append('apellido', apellido);
          formData.append('apodo', apodo);
          
          if (archivoFoto) {
              formData.append('foto_perfil', archivoFoto);
          }
          
          if (passwordNuevo) {
              formData.append('passwordActual', passwordActual);
              formData.append('passwordNuevo', passwordNuevo);
          }

          const res = await axios.put(`${API_BASE_URL}/usuarios/perfil`, formData, config);
          
          // Actualizar contexto
          if (actualizarUsuarioState) {
             actualizarUsuarioState(res.data.usuario);
          }
          
          setMensajePerfil({ tipo: 'exito', texto: 'Perfil actualizado correctamente.' });
          setEditando(false);
          
          // Limpiar campos sensibles
          setPasswordActual('');
          setPasswordNuevo('');
          setPasswordConfirmar('');
          setArchivoFoto(null);

      } catch (error) {
          setMensajePerfil({ tipo: 'error', texto: error.response?.data?.mensaje || 'Error al actualizar' });
      } finally {
          setCargandoPerfil(false);
      }
  };

  return (
    <div className="min-h-screen bg-gray-900/10 p-4 sm:p-8 lg:p-12 relative">

        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <MusicWaves />
        </div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        <h1 className="text-4xl font-extrabold text-yellow-500 mb-8 border-b border-gray-700 pb-4">Mi Perfil</h1>

        {/* TARJETA PERFIL */}
        <div className="bg-gray-800 rounded-xl shadow-xl border border-gray-700 overflow-hidden">
            <div className="bg-gray-750 p-6 border-b border-gray-700 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    Datos Personales
                </h2>
                {!editando && (
                    <button onClick={() => setEditando(true)} className="bg-blue-600 hover:bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold transition shadow-md">
                        Editar Perfil
                    </button>
                )}
            </div>

            <div className="p-6">
                {mensajePerfil && (
                    <div className={`p-3 mb-6 rounded text-center font-medium ${mensajePerfil.tipo === 'exito' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'}`}>
                        {mensajePerfil.texto}
                    </div>
                )}

                {editando ? (
                    <form onSubmit={guardarCambios} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Nombre</label>
                                <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 outline-none" required />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Apellido</label>
                                <input type="text" value={apellido} onChange={(e) => setApellido(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 outline-none" required />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Apodo</label>
                                <input type="text" value={apodo} onChange={(e) => setApodo(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 outline-none" />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-1">Foto de Perfil</label>
                                <div className="flex items-center gap-3">
                                    {previewFoto && <img src={previewFoto} alt="Previa" className="w-10 h-10 rounded-full object-cover border border-gray-500" />}

                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-600 file:text-white hover:file:bg-yellow-500 cursor-pointer"
                                    />
                                </div>
                            </div>
                        </div>

                        <hr className="border-gray-700" />

                        <div>
                             <h3 className="text-yellow-500 font-bold text-lg mb-3">Cambiar Contraseña (Opcional)</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-gray-400 text-sm mb-1">Contraseña Actual</label>
                                    <input type="password" value={passwordActual} onChange={(e) => setPasswordActual(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 outline-none" placeholder="Requerido para cambiarla" />
                                </div>
                                <div>
                                    <label className="block text-gray-400 text-sm mb-1">Nueva Contraseña</label>
                                    <input type="password" value={passwordNuevo} onChange={(e) => setPasswordNuevo(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 outline-none" placeholder="Mínimo 6 caracteres" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-gray-400 text-sm mb-1">Confirmar Nueva Contraseña</label>
                                    <input type="password" value={passwordConfirmar} onChange={(e) => setPasswordConfirmar(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-lg text-white focus:border-yellow-500 outline-none" placeholder="Repite la nueva contraseña" />
                                </div>
                             </div>
                        </div>

                        <div className="bg-gray-900/50 p-3 rounded border border-gray-700">
                            <label className="block text-gray-500 text-xs uppercase font-bold mb-1">Correo Electrónico (No editable)</label>
                            <div className="text-gray-300">{usuario?.email}</div>
                            <p className="text-xs text-gray-600 mt-1">* Contacta al administrador para cambiar tu email.</p>
                        </div>

                        <div className="flex gap-4 justify-end pt-4">
                            <button type="button" onClick={() => setEditando(false)} disabled={cargandoPerfil} className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded transition">Cancelar</button>
                            <button type="submit" disabled={cargandoPerfil} className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded transition font-bold">
                                {cargandoPerfil ? 'Guardando...' : 'Guardar Cambios'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-32 h-32 rounded-full bg-gray-700 flex-shrink-0 overflow-hidden border-4 border-gray-600 mx-auto md:mx-0 shadow-lg">
                            {usuario?.foto_perfil ? (
                                <img 
                                    src={getFotoUrl(usuario.foto_perfil)} 
                                    alt="Perfil" 
                                    className="w-full h-full object-cover" 
                                    onError={(e) => {e.target.onerror = null; e.target.src='https://via.placeholder.com/150?text=User';}} 
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-5xl text-gray-500">
                                    <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                </div>
                            )}
                        </div>
                        <div className="flex-grow space-y-3 text-center md:text-left">
                            <h3 className="text-3xl font-bold text-white">{usuario?.nombre} {usuario?.apellido}</h3>
                            <p className="text-yellow-500 font-medium text-lg">@{usuario?.apodo || 'SinApodo'}</p>
                            <div className="inline-block bg-gray-900 px-3 py-1 rounded text-sm text-gray-400 border border-gray-700">{usuario?.email}</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
        
        {/* HISTORIAL */}
        <h2 className="text-3xl font-extrabold text-white mb-6 border-b border-gray-700 pb-2 mt-12">
            Historial de Cotizaciones
        </h2>

        {!cargandoHistorial && historialSolicitudes.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 items-start">
                {historialSolicitudes.map((solicitud) => {
                    const lista = obtenerServiciosSeguro(solicitud.servicios_json);
                    return (
                        <div key={solicitud.id} className="bg-gray-800 p-5 rounded-lg shadow-lg border border-gray-700 hover:border-gray-600 transition h-fit">
                            <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-700">
                                <h3 className="text-lg font-bold text-white">Cotización #{solicitud.id}</h3>
                                <span className={`px-2 py-1 text-xs font-bold rounded uppercase text-white ${obtenerClaseEstado(solicitud.estado)}`}>
                                    {solicitud.estado}
                                </span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <p className="text-2xl font-bold text-yellow-500">${parseFloat(solicitud.precio_final).toFixed(2)}</p>
                                <p className="text-sm text-gray-400">{formatearFecha(solicitud.fecha_solicitud)}</p>
                            </div>

                            <details className="mt-3 text-gray-400 text-sm cursor-pointer group">
                                <summary className="hover:text-yellow-500 transition-colors font-semibold flex justify-between items-center list-none">
                                    <span>Ver detalle ({lista.length} servicios)</span>
                                    <span className="transform group-open:rotate-180 transition-transform duration-200">▼</span>
                                </summary>
                                <div className="mt-3 pl-3 border-l-2 border-gray-600 bg-gray-900 p-3 rounded animate-fadeIn">
                                    {lista.length > 0 ? (
                                        lista.map((s, i) => (
                                            <div key={i} className="flex justify-between py-2 border-b border-gray-800 last:border-0">
                                                <span className="text-gray-300">{s.nombre}</span>
                                                <span className="text-yellow-500 font-semibold">
                                                    ${parseFloat(s.precio).toFixed(2)}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        <p className="italic text-gray-500">Sin detalles disponibles.</p>
                                    )}
                                </div>
                            </details>
                        </div>
                    );
                })}
            </div>
        ) : (
             !cargandoHistorial && <p className="text-gray-500 text-center">No hay historial.</p>
        )}

      </div>
    </div>
  );
};

export default PaginaPerfil;