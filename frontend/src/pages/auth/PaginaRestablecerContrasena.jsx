
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import MusicWaves from '../../components/common/MusicWaves';

const API_BASE_URL = 'http://localhost:4000/api'; 

const PaginaRestablecerContrasena = () => {
    const { token } = useParams();
    const navigate = useNavigate();

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');
    const [mensajeExito, setMensajeExito] = useState('');
    const [tokenValido, setTokenValido] = useState(true);

    const validarContrasena = (pass) => {
        if (pass.length < 6) {
            return 'La contraseña debe tener al menos 6 caracteres.';
        }
        return '';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMensajeExito('');

        if (password !== confirmPassword) {
            setError('Las contraseñas no coinciden.');
            return;
        }

        const validacionError = validarContrasena(password);
        if (validacionError) {
            setError(validacionError);
            return;
        }

        setCargando(true);

        try {
            // Endpoint para restablecer la contraseña con el token
            await axios.post(`${API_BASE_URL}/auth/restablecer-contrasena`, {
                token: token,
                nuevaContrasena: password
            });

            setMensajeExito('¡Contraseña restablecida exitosamente! Serás redirigido a Iniciar Sesión.');
            
            setTimeout(() => {
                navigate('/iniciar-sesion');
            }, 3000);

        } catch (err) {
            const msg = err.response?.data?.mensaje || 'Error al restablecer la contraseña. El enlace puede haber expirado o ser inválido.';
            setError(msg);
            setTokenValido(false); 
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        if (!token) {
            setTokenValido(false);
            setError('Token de recuperación no encontrado en la URL.');
        }
    }, [token]);


    if (!tokenValido) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900/10 text-white">
                <MusicWaves />
                <div className="w-full max-w-md bg-red-900 border border-red-700 shadow-2xl rounded-lg p-8 text-center">
                    <h1 className="text-3xl font-bold mb-4">Error de Recuperación</h1>
                    <p className="text-lg mb-6">{error || 'El enlace de restablecimiento es inválido o ha expirado.'}</p>
                    <button 
                        onClick={() => navigate('/solicitud-recuperacion')}
                        className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-2 px-4 rounded-lg transition duration-300"
                    >
                        Solicitar nuevo enlace
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900/10">
            <MusicWaves />
            <div className="w-full max-w-md bg-gray-800 shadow-2xl rounded-lg p-8">
                <h1 className="text-3xl font-bold text-center text-white mb-6">
                    Establecer Nueva Contraseña
                </h1>
                <p className="text-center text-gray-400 mb-8">
                    Ingresa y confirma tu nueva contraseña.
                </p>

                {error && (
                    <div className="bg-red-900 border border-red-700 text-white p-3 rounded-lg mb-4 text-center">
                        {error}
                    </div>
                )}

                {mensajeExito && (
                    <div className="bg-green-700 border border-green-500 text-white p-3 rounded-lg mb-4 text-center">
                        {mensajeExito}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grupo-control">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Nueva Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                            disabled={cargando || mensajeExito}
                        />
                    </div>
                    <div className="grupo-control">
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-1">Confirmar Contraseña</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                            disabled={cargando || mensajeExito}
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={cargando || mensajeExito} 
                        className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                    >
                        {cargando ? 'Restableciendo...' : 'Restablecer Contraseña'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PaginaRestablecerContrasena;