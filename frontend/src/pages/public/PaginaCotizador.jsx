
import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import MusicWaves from '../../components/common/MusicWaves';

const API_BASE_URL = 'http://localhost:4000/api';

const PaginaCotizador = () => {
    const { usuario, esAutenticado, token } = useAuth(); 
    const navigate = useNavigate();

    useEffect(() => {
        if (!esAutenticado) {
            navigate('/iniciar-sesion', {
                state: { mensaje: 'Debes iniciar sesión para poder cotizar.', from: '/cotizador' }
            });
        }
    }, [esAutenticado, navigate]);

    if (!esAutenticado) return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Cargando...</div>;

    // Estados
    const [serviciosDisponibles, setServiciosDisponibles] = useState([]);
    const [serviciosSeleccionados, setServiciosSeleccionados] = useState([]);
    const [telefono, setTelefono] = useState('');
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    const [mensajeExito, setMensajeExito] = useState(null);

    useEffect(() => {
        const fetchServicios = async () => {
            setCargando(true);
            try {
                const res = await axios.get(`${API_BASE_URL}/servicios`);
                setServiciosDisponibles(Array.isArray(res.data) ? res.data : []);
            } catch (err) {
                setError('No se pudieron cargar los servicios.');
            } finally {
                setCargando(false);
            }
        };
        fetchServicios();
    }, []);

    // Lógica de selección y precio 
    const manejarSeleccion = (servicio) => {
        setServiciosSeleccionados(prev => {
            const index = prev.findIndex(s => s.id === servicio.id);
            if (index > -1) return prev.filter(s => s.id !== servicio.id);
            return [...prev, servicio];
        });
    };

    const precioFinal = useMemo(() => {
        return serviciosSeleccionados.reduce((total, servicio) => total + parseFloat(servicio.precio), 0);
    }, [serviciosSeleccionados]);

    // Manejo del Envío 
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (serviciosSeleccionados.length === 0 || !telefono) {
            setError('Debes seleccionar servicios y un teléfono.');
            return;
        }

        setCargando(true);
        setError(null);
        setMensajeExito(null);

        const datosSolicitud = {
            usuarioId: usuario?.id || null,
            telefono: telefono,
            serviciosSeleccionados: serviciosSeleccionados.map(s => ({
                id: s.id,
                nombre: s.nombre,
                precio: s.precio
            })),
            precioFinal: precioFinal,
        };

        // Configuración del token 
        const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

        try {

            await axios.post(`${API_BASE_URL}/solicitudes/crear`, datosSolicitud, config);

            setMensajeExito('¡Solicitud enviada con éxito!');
            setServiciosSeleccionados([]);
            setTelefono('');

            setTimeout(() => {
                navigate('/user/solicitudes');
            }, 2000);

        } catch (err) {
            console.error("Error envío:", err);
            setError(err.response?.data?.mensaje || 'Error al enviar la solicitud.');
        } finally {
            setCargando(false);
        }
    };


    return (
        <div className="min-h-screen bg-gray-900/10 flex items-start justify-center p-4 pt-20 sm:p-6">

            {/* Fondo animado */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <MusicWaves />
            </div>

            {/* Contenedor */}
            <div className="w-full max-w-screen-xl mx-auto bg-gray-800 p-6 sm:p-8 rounded-xl shadow-2xl relative z-10 border border-gray-700 mt-12">

                {/* Título */}
                <h1 className="text-[clamp(1.25rem,2.2vw,2rem)] md:text-[clamp(1.5rem,2.6vw,2.5rem)] font-extrabold text-yellow-500 text-center mb-6">
                    Cotiza tu Proyecto
                </h1>

                {/* Mensaje de éxito */}
                {mensajeExito && (
                    <div className="bg-green-900 text-white p-3 rounded mb-4 text-sm text-center shadow-lg border border-green-700">
                        {mensajeExito}
                    </div>
                )}

                {/* Grid principal */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Servicios */}
                    <div className="lg:col-span-2">
                        <h2 className="text-lg font-semibold text-white mb-3">Selecciona Servicios:</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {serviciosDisponibles.map(servicio => {
                                const isSelected = serviciosSeleccionados.some(s => s.id === servicio.id);

                                return (
                                    <div
                                        key={servicio.id}
                                        onClick={() => manejarSeleccion(servicio)}
                                        className={`p-4 rounded-lg cursor-pointer border transition-all duration-200
                                        ${isSelected
                                                ? 'bg-yellow-900/30 border-yellow-500 shadow-md'
                                                : 'bg-gray-700 border-gray-600 hover:bg-gray-600 hover:shadow-lg'}
                                    `}
                                    >
                                        <div className="flex justify-between items-center mb-1">
                                            <h3 className="text-base md:text-lg font-bold text-white">{servicio.nombre}</h3>
                                            <span className="text-base md:text-lg font-bold text-green-400 ml-2">
                                                ${parseFloat(servicio.precio).toFixed(0)}
                                            </span>
                                        </div>

                                        <p className="text-gray-400 text-sm md:text-base leading-snug">
                                            {servicio.descripcion}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Resumen */}
                    <div className="lg:col-span-1 bg-gray-700/40 backdrop-blur-sm p-4 rounded-lg border border-gray-600 h-fit sticky top-4 shadow-xl">

                        <h2 className="text-lg font-semibold text-white mb-3">Resumen</h2>

                        <div className="space-y-1 mb-4 max-h-40 overflow-y-auto text-sm md:text-base text-gray-300 pr-1">
                            {serviciosSeleccionados.map(s => (
                                <div
                                    key={s.id}
                                    className="flex justify-between border-b border-gray-600 pb-1"
                                >
                                    <span className="truncate pr-2">{s.nombre}</span>
                                    <span>${parseFloat(s.precio).toFixed(0)}</span>
                                </div>
                            ))}

                            {serviciosSeleccionados.length === 0 && (
                                <p className="italic opacity-50 text-center py-1">Ninguno seleccionado.</p>
                            )}
                        </div>

                        {/* Total */}
                        <div className="flex justify-between text-xl md:text-2xl font-bold text-yellow-500 mb-4 pt-2 border-t border-gray-500">
                            <span>TOTAL:</span>
                            <span>${precioFinal.toFixed(2)}</span>
                        </div>

                        {/* Formulario */}
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="block text-xs md:text-sm font-bold text-gray-400 uppercase mb-1">
                                    Teléfono
                                </label>

                                <input
                                    type="tel"
                                    value={telefono}
                                    onChange={(e) => setTelefono(e.target.value)}
                                    required
                                    className="w-full p-2 bg-gray-900 text-white text-base md:text-lg rounded border border-gray-500
                                       focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition"
                                    placeholder="+54..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={cargando}
                                className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-3 md:py-3 rounded text-base md:text-lg
                                   transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {cargando ? 'Enviando...' : 'Enviar Solicitud'}
                            </button>
                        </form>

                    </div>
                </div>
            </div>
        </div>
    );


};

export default PaginaCotizador;