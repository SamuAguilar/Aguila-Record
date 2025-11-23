
import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const API_BASE_URL = 'http://localhost:4000/api';

const CotizadorPlanes = () => {

  const { token, esAutenticado } = useAuth(); 

  // Estados del componente
  const [serviciosDisponibles, setServiciosDisponibles] = useState([]);
  const [serviciosSeleccionados, setServiciosSeleccionados] = useState([]); 
  const [telefono, setTelefono] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [mensajeExito, setMensajeExito] = useState(null);

  // Obtener Servicios del Backend al montar el componente
  useEffect(() => {
    const obtenerServicios = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/servicios`);
        setServiciosDisponibles(res.data);
      } catch (err) {
        setError('Error al cargar la lista de servicios. Intenta recargar la página.');
        console.error("Error al obtener servicios:", err);
      } finally {
        setCargando(false);
      }
    };
    obtenerServicios();
  }, []);

  //  Cálculo del Precio Final 
  const precioFinal = useMemo(() => {
    return serviciosSeleccionados.reduce((total, id) => {
      const servicio = serviciosDisponibles.find(s => s.id === id);
      return total + (servicio ? parseFloat(servicio.precio) : 0);
    }, 0).toFixed(2);
  }, [serviciosSeleccionados, serviciosDisponibles]); 

  // Manejar selección/deselección de un servicio
  const manejarSeleccion = (servicioId) => {
    setServiciosSeleccionados(prev => 
      prev.includes(servicioId)
        ? prev.filter(id => id !== servicioId) 
        : [...prev, servicioId]
    );
  };
  
  // Helper para obtener el detalle de servicios seleccionados 
  const detalleServicios = useMemo(() => {
      return serviciosSeleccionados.map(id => {
          const s = serviciosDisponibles.find(service => service.id === id);
          return s ? { nombre: s.nombre, precio: parseFloat(s.precio).toFixed(2) } : null;
      }).filter(item => item !== null);
  }, [serviciosSeleccionados, serviciosDisponibles]);

  // Manejar el envío de la Solicitud
  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError(null);
    setMensajeExito(null);

    if (serviciosSeleccionados.length === 0) {
      setError('Debes seleccionar al menos un servicio para cotizar.');
      return;
    }
    if (!telefono) {
      setError('El número de teléfono es obligatorio para contactarte.');
      return;
    }

    setCargando(true);
    
    // Prepara los datos para el Backend
    const datosEnvio = {
      telefono,
      serviciosSeleccionados: detalleServicios,
      precioFinal: parseFloat(precioFinal) 
    };
    

    const config = token ? {
        headers: {
            Authorization: `Bearer ${token}`
        }
    } : {};
    
    try {
      await axios.post(`${API_BASE_URL}/solicitudes/crear`, datosEnvio, config);

      setMensajeExito('¡Cotización enviada con éxito! Pronto nos contactaremos a tu teléfono.');
      setServiciosSeleccionados([]);
      setTelefono('');

    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al enviar la solicitud. Verifica tu conexión.');
    } finally {
      setCargando(false);
    }
  };

  // Renderizado de carga y errores
  if (cargando && serviciosDisponibles.length === 0 && !error) {
    return <div className="text-center text-xl text-yellow-500">Cargando servicios disponibles...</div>;
  }
  
  if (error && serviciosDisponibles.length === 0) {
    return <div className="text-center text-xl text-red-500 p-8 border border-red-700 rounded-lg">{error}</div>;
  }
  
  // Renderizado Principal
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      

      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-2xl font-semibold mb-4 text-white">Selecciona tus Servicios:</h2>
        
        {serviciosDisponibles.map(servicio => (
          <div 
            key={servicio.id} 
            className={`p-5 rounded-xl shadow-lg transition-all cursor-pointer border-2 
              ${serviciosSeleccionados.includes(servicio.id)
                ? 'bg-gray-700 border-yellow-500 ring-4 ring-yellow-500/50'
                : 'bg-gray-800 border-gray-700 hover:bg-gray-700/70' 
              }`
            }
            onClick={() => manejarSeleccion(servicio.id)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-yellow-500">{servicio.nombre}</h3>
              <span className="text-2xl font-bold text-white">${parseFloat(servicio.precio).toFixed(2)}</span>
            </div>
            <p className="text-gray-400 mt-2">{servicio.descripcion}</p>
          </div>
        ))}
        
        {serviciosDisponibles.length === 0 && (
            <div className="text-center p-6 bg-gray-800 rounded-lg text-gray-400">
                Aún no hay servicios disponibles para cotizar.
            </div>
        )}
      </div>


      <div className="lg:col-span-1 sticky top-8 h-fit">
        <form onSubmit={manejarEnvio} className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700 space-y-6">
          
          <h2 className="text-2xl font-bold text-white border-b border-yellow-500 pb-3">
            Tu Cotización Final
          </h2>

          {/* Resumen de Servicios */}
          <div className="space-y-2 text-gray-300">
            {serviciosSeleccionados.length === 0 ? (
                <p className="text-yellow-500 italic">Selecciona un servicio para comenzar.</p>
            ) : (
                detalleServicios.map((s, index) => (
                    <div key={index} className="flex justify-between">
                        <span>{s.nombre}</span>
                        <span>${s.precio}</span>
                    </div>
                ))
            )}
            <div className="pt-4 border-t border-gray-600 flex justify-between items-center text-3xl font-extrabold text-yellow-500">
                <span>TOTAL:</span>
                <span>${precioFinal}</span>
            </div>
          </div>
          
          {/* Campo de Teléfono */}
          <div className="pt-4 border-t border-gray-700">
            <label htmlFor="telefono" className="block text-sm font-medium text-gray-300 mb-2">
              Tu Teléfono de Contacto (Obligatorio)
            </label>
            <input
              id="telefono"
              name="telefono"
              type="tel"
              required
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="Ej: +54 9 11 5555 5555"
            />
            {!esAutenticado && (
                <p className="text-xs text-gray-500 mt-2">
                    Estás cotizando como invitado. Si te registras, la solicitud quedará guardada en tu perfil.
                </p>
            )}
          </div>

          {/* Mensajes y Botón */}
          {error && (
            <div className="bg-red-900 border border-red-700 text-red-300 p-3 rounded-md text-sm">{error}</div>
          )}
          {mensajeExito && (
            <div className="bg-green-900 border border-green-700 text-green-300 p-3 rounded-md text-sm">{mensajeExito}</div>
          )}
          
          <button
            type="submit"
            disabled={cargando || serviciosSeleccionados.length === 0}
            className={`w-full ${cargando || serviciosSeleccionados.length === 0 ? 'opacity-70 cursor-not-allowed' : ''} btn-primario transition-all`} 
          >
            {cargando ? 'Enviando Solicitud...' : 'Enviar Solicitud'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CotizadorPlanes;