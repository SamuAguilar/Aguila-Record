import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const API_BASE_URL = 'http://localhost:4000/api';

const GestionUsuarios = () => {
  const { token, usuario: usuarioActual, actualizarUsuarioState } = useAuth();
  
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);
  

  const [usuarioEditando, setUsuarioEditando] = useState(null); 
  const [formDatos, setFormDatos] = useState({ nombre: '', apellido: '', email: '', rol: 'Usuario' });

  const config = { headers: { Authorization: `Bearer ${token}` } };
  
  const mostrarMensaje = (tipo, mensaje) => {
    if (tipo === 'exito') {
      setMensajeExito(mensaje);
      setError(null);
    } else {
      setError(mensaje);
      setMensajeExito(null);
    }
    setTimeout(() => { setMensajeExito(null); setError(null); }, 4000);
  };

  // Obtener todos los usuarios
  const fetchUsuarios = async () => {
    setCargando(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/usuarios/admin/todos`, config);
      setUsuarios(res.data);
    } catch (err) {
      mostrarMensaje('error', 'Error al cargar usuarios.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => { fetchUsuarios(); }, []);

  // Elimina Usuario
  const manejarEliminacion = async (id, email) => {
    if (!window.confirm(`¿Estás seguro de eliminar al usuario ${email}? Esta acción borrará también sus solicitudes.`)) return;
    
    try {
      await axios.delete(`${API_BASE_URL}/usuarios/admin/${id}`, config);
      setUsuarios(prev => prev.filter(u => u.id !== id));
      mostrarMensaje('exito', 'Usuario eliminado correctamente.');
    } catch (err) {
      mostrarMensaje('error', 'Error al eliminar usuario.');
    }
  };

  // Editar Usuario 
  const iniciarEdicion = (usuario) => {
      setUsuarioEditando(usuario.id);
      setFormDatos({ 
          nombre: usuario.nombre || '', 
          apellido: usuario.apellido || '', 
          email: usuario.email || '', 
          rol: usuario.rol || 'Usuario' 
      });
  };

  const cancelarEdicion = () => {
      setUsuarioEditando(null);
      setFormDatos({ nombre: '', apellido: '', email: '', rol: 'Usuario' });
  };

  const guardarEdicion = async (id) => {
      try {
          const res = await axios.put(`${API_BASE_URL}/usuarios/admin/${id}`, formDatos, config);
          
          // actualiza la lista local
          setUsuarios(prev => prev.map(u => (u.id === id ? { ...u, ...formDatos } : u)));
          
          if (usuarioActual && usuarioActual.id === id) {
              if (actualizarUsuarioState && res.data.usuario) {
                  actualizarUsuarioState(res.data.usuario);
              }
          }

          mostrarMensaje('exito', 'Usuario actualizado correctamente.');
          cancelarEdicion();
      } catch (err) {
          mostrarMensaje('error', err.response?.data?.mensaje || 'Error al actualizar usuario.');
      }
  };

  // Manejador genérico para inputs
  const handleChange = (e) => {
      const { name, value } = e.target;
      setFormDatos(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-2xl">
      <h2 className="text-3xl font-extrabold text-yellow-500 mb-6 border-b border-gray-700 pb-3">
        Gestión de Usuarios
      </h2>

      {mensajeExito && <div className="bg-green-900 text-white p-3 rounded mb-4 text-center">{mensajeExito}</div>}
      {error && <div className="bg-red-900 text-white p-3 rounded mb-4 text-center">{error}</div>}

      <div className="overflow-x-auto bg-gray-900 rounded-lg shadow-inner">
        <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700 sticky top-0">
                <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Nombre</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Rol</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Estado</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Acciones</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-700 text-sm">
                {usuarios.map(u => (
                    <tr key={u.id} className="hover:bg-gray-800 transition-colors duration-150">
                        
                        {/* COLUMNA NOMBRE */}
                        <td className="px-4 py-3 whitespace-nowrap text-white">
                            {usuarioEditando === u.id ? (
                                <div className="flex gap-2">
                                    <input 
                                        name="nombre"
                                        value={formDatos.nombre} 
                                        onChange={handleChange} 
                                        className="bg-gray-700 p-1 rounded w-24 text-white border border-gray-600 focus:border-yellow-500 outline-none" 
                                        placeholder="Nombre" 
                                    />
                                    <input 
                                        name="apellido"
                                        value={formDatos.apellido} 
                                        onChange={handleChange} 
                                        className="bg-gray-700 p-1 rounded w-24 text-white border border-gray-600 focus:border-yellow-500 outline-none" 
                                        placeholder="Apellido" 
                                    />
                                </div>
                            ) : (
                                <span className="font-medium">{u.nombre} {u.apellido}</span>
                            )}
                        </td>

                        {/* COLUMNA EMAIL */}
                        <td className="px-4 py-3 whitespace-nowrap text-gray-300">
                            {usuarioEditando === u.id ? (
                                <input 
                                    name="email"
                                    value={formDatos.email} 
                                    onChange={handleChange} 
                                    className="bg-gray-700 p-1 rounded w-full text-white border border-gray-600 focus:border-yellow-500 outline-none" 
                                />
                            ) : (
                                u.email
                            )}
                        </td>

                        {/* COLUMNA ROL */}
                        <td className="px-4 py-3 whitespace-nowrap">
                             {usuarioEditando === u.id ? (
                                <select 
                                    name="rol"
                                    value={formDatos.rol} 
                                    onChange={handleChange} 
                                    className="bg-gray-700 text-white p-1 rounded border border-gray-600 focus:border-yellow-500 outline-none cursor-pointer"
                                >
                                    <option value="Usuario">Usuario</option>
                                    <option value="Administrador">Administrador</option>
                                </select>
                            ) : (
                                <span className={`px-2 py-1 rounded text-xs font-bold ${u.rol === 'Administrador' ? 'bg-purple-900 text-purple-200' : 'bg-gray-700 text-gray-300'}`}>
                                    {u.rol}
                                </span>
                            )}
                        </td>

                        {/* COLUMNA ESTADO */}
                        <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${u.verificado ? 'bg-green-900 text-green-200' : 'bg-yellow-900 text-yellow-200'}`}>
                                {u.verificado ? 'Verificado' : 'Pendiente'}
                            </span>
                        </td>

                        {/* COLUMNA ACCIONES */}
                        <td className="px-4 py-3 whitespace-nowrap space-x-3">
                            {usuarioEditando === u.id ? (
                                <>
                                    <button onClick={() => guardarEdicion(u.id)} className="text-green-400 hover:text-green-300 font-bold transition-colors">
                                        <i className="fas fa-save mr-1"></i> Guardar
                                    </button>
                                    <button onClick={cancelarEdicion} className="text-gray-400 hover:text-white transition-colors">
                                        <i className="fas fa-times mr-1"></i> Cancelar
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => iniciarEdicion(u)} className="text-blue-400 hover:text-blue-300 mr-2 transition-colors" title="Editar Usuario">
                                        <i className="fas fa-edit"></i> Editar
                                    </button>
                                    <button onClick={() => manejarEliminacion(u.id, u.email)} className="text-red-400 hover:text-red-300 transition-colors" title="Eliminar Usuario">
                                        <i className="fas fa-trash"></i> Eliminar
                                    </button>
                                </>
                            )}
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
      
      {!cargando && usuarios.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No hay usuarios registrados.</p>
      )}
    </div>
  );
};

export default GestionUsuarios;