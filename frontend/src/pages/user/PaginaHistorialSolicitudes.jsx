
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../contexts/AuthContext';

const API_BASE_URL = 'http://localhost:4000/api';

const PaginaHistorialSolicitudes = () => {
    const { token, esAutenticado } = useAuth();
    
    const [solicitudes, setSolicitudes] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);

    // 1. Configuración de Peticiones 
    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
    
    const parseServicios = (serviciosJson) => {
        if (!serviciosJson || String(serviciosJson).trim() === '') {
            return 'Sin servicios detallados';
        }
        
        let servicios = serviciosJson;


        if (typeof serviciosJson === 'object' && serviciosJson !== null) {

            servicios = serviciosJson;
        } else if (typeof serviciosJson === 'string') {
            try {
                servicios = JSON.parse(serviciosJson);
            } catch (e) {
                console.error("Error al parsear el JSON de la solicitud:", e, "Dato recibido:", serviciosJson);
                return 'Detalle no disponible (Error de Formato)'; 
            }
        } else {
            return 'Detalle no disponible (Tipo de dato inesperado)';
        }

        // Lógica para mostrar el resumen 
        if (Array.isArray(servicios) && servicios.length > 0) {
            const nombres = servicios.map(s => s.nombre || 'Servicio Desconocido');
            
            if (nombres.length > 2) {
                return `${nombres.slice(0, 2).join(', ')} y ${nombres.length - 2} más.`;
            }
            return nombres.join(', ');
        }
        
        return 'Sin servicios seleccionados';
    };

    // Función auxiliar para estilos de estado
    const obtenerClaseEstado = (estado) => {
        switch (estado) {
            case 'Pendiente':
                return 'bg-yellow-600';
            case 'Contactado':
                return 'bg-blue-600';
            case 'En Proceso':
                return 'bg-indigo-600';
            case 'Cerrado (Éxito)':
                return 'bg-green-600';
            case 'Cerrado (Fallo)':
                return 'bg-red-600';
            default:
                return 'bg-gray-500';
        }
    };
    
    //  Función de Lectura
    const fetchHistorial = async () => {
        if (!esAutenticado) return;

        setCargando(true);
        setError(null);
        try {
            const res = await axios.get(`${API_BASE_URL}/solicitudes/usuario`, config); 
            setSolicitudes(res.data);
        } catch (err) {
            console.error("Error al obtener historial de solicitudes:", err.response?.data?.mensaje || err.message);
            setError('No se pudo cargar tu historial. Intenta nuevamente más tarde.');
        } finally {
            setCargando(false);
        }
    };

    // Efecto para cargar los datos al montar el componente
    useEffect(() => {
        fetchHistorial();
    }, [esAutenticado, token]); 


    if (cargando) {
        return <div className="p-8 text-white text-center">Cargando historial...</div>;
    }

    if (error) {
        return <div className="p-8 text-red-500 text-center">{error}</div>;
    }

    return (
        <div className="p-8 bg-gray-900 min-h-screen">
            <h1 className="text-4xl font-bold text-yellow-500 mb-6">Mi Historial de Cotizaciones</h1>
            <p className="text-gray-300 mb-8">Solicitudes Enviadas ({solicitudes.length})</p>

            {solicitudes.length === 0 ? (
                <div className="p-6 bg-gray-800 rounded-lg text-center text-gray-400">
                    <p className="text-lg">No has enviado solicitudes de cotización.</p>
                    <p className="mt-2 text-sm">¡Ve al cotizador para empezar!</p>
                </div>
            ) : (
                <div className="overflow-x-auto shadow-lg rounded-lg">
                    <table className="min-w-full divide-y divide-gray-700 bg-gray-800">
                        <thead className="bg-gray-700">
                            <tr>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Fecha</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Servicios</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Precio Final</th>
                                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Estado</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {solicitudes.map((solicitud) => (
                                <tr key={solicitud.id} className="hover:bg-gray-700 transition-colors">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-300">
                                        {new Date(solicitud.fecha_solicitud).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                    </td>
                                    <td className="px-4 py-4 text-sm text-gray-400">
                                        {parseServicios(solicitud.servicios_json)}
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-green-400">
                                        ${parseFloat(solicitud.precio_final).toFixed(2)}
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap">
                                        <span className={`px-3 py-1 text-xs font-semibold rounded-full text-white ${obtenerClaseEstado(solicitud.estado)}`}>
                                            {solicitud.estado}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default PaginaHistorialSolicitudes;