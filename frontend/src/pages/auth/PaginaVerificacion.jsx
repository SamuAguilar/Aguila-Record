import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import MusicWaves from '../../components/common/MusicWaves';

const API_BASE_URL = 'http://localhost:4000/api'; 

const PaginaVerificacion = () => {
    const { token } = useParams(); // Obtiene el token de la URL
    const navigate = useNavigate();

    const [estadoVerificacion, setEstadoVerificacion] = useState('cargando');
    const [mensaje, setMensaje] = useState('Verificando tu cuenta...');
    
    useEffect(() => {
        if (!token) {
            setEstadoVerificacion('error');
            setMensaje('Enlace de verificación incompleto o inválido.');
            return;
        }

        const verificarCuenta = async () => {
            try {
                const res = await axios.get(`${API_BASE_URL}/auth/verificar-cuenta/${token}`);
                
                setEstadoVerificacion('exito');
                setMensaje(res.data.mensaje || '¡Cuenta verificada exitosamente! Serás redirigido para iniciar sesión.');
                
                // Redirigir a la página de login después de 3 segundos
                setTimeout(() => {
                    navigate('/iniciar-sesion', { state: { mensajeUrgente: '¡Tu cuenta ha sido verificada! Inicia sesión para continuar.' } });
                }, 3000);

            } catch (err) {
                setEstadoVerificacion('error');
                const msg = err.response?.data?.mensaje || 'Error al verificar la cuenta. El enlace puede haber expirado o ser inválido.';
                setMensaje(msg);
            }
        };

        verificarCuenta();
    }, [token, navigate]);

    const getEstilo = () => {
        switch (estadoVerificacion) {
            case 'exito':
                return 'bg-green-700 border-green-500';
            case 'error':
                return 'bg-red-900 border-red-700';
            case 'cargando':
            default:
                return 'bg-gray-700 border-gray-600';
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900/10 text-white">
            <MusicWaves />
            <div className={`w-full max-w-md border shadow-2xl rounded-lg p-8 text-center transition-colors duration-500 ${getEstilo()}`}>
                <h1 className="text-3xl font-bold mb-4">
                    {estadoVerificacion === 'exito' && 'Verificación Exitosa'}
                    {estadoVerificacion === 'error' && 'Error de Verificación'}
                    {estadoVerificacion === 'cargando' && 'Procesando...'}
                </h1>
                <p className="text-lg mb-6">{mensaje}</p>
                
                {(estadoVerificacion === 'error' || estadoVerificacion === 'exito') && (
                    <button 
                        onClick={() => navigate('/iniciar-sesion')}
                        className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-4 rounded-lg transition duration-300 mt-4"
                    >
                        Ir a Iniciar Sesión
                    </button>
                )}
                {estadoVerificacion === 'cargando' && (
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mt-4"></div>
                )}
            </div>
        </div>
    );
};

export default PaginaVerificacion;