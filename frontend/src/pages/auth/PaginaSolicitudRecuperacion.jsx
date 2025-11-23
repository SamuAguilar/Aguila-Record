
import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import MusicWaves from '../../components/common/MusicWaves';

const API_BASE_URL = 'http://localhost:4000/api'; 

const PaginaSolicitudRecuperacion = () => {
    const [email, setEmail] = useState('');
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');
    const [mensajeExito, setMensajeExito] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMensajeExito('');
        setCargando(true);

        try {
            // Endpoint para solicitar la recuperación de contraseña
            await axios.post(`${API_BASE_URL}/auth/solicitar-recuperacion`, { email });

            setMensajeExito('Si el email está registrado, recibirás un correo con el enlace para restablecer tu contraseña. Por favor, revisa tu bandeja de entrada y spam.');
            setEmail('');
        } catch (err) {
            const msg = err.response?.data?.mensaje || 'Error al procesar la solicitud. Por favor, intenta de nuevo.';
            setError(msg);
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900/10">
            <MusicWaves />
            <div className="w-full max-w-md bg-gray-800 shadow-2xl rounded-lg p-8">
                <h1 className="text-3xl font-bold text-center text-white mb-6">
                    Recuperar Contraseña
                </h1>
                <p className="text-center text-gray-400 mb-8">
                    Ingresa el email de tu cuenta y te enviaremos un enlace para restablecer tu contraseña.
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
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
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
                        {cargando ? 'Enviando Solicitud...' : 'Enviar Enlace de Recuperación'}
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-6">
                    <Link to="/iniciar-sesion" className="text-yellow-500 hover:text-yellow-400 font-semibold transition duration-150">
                        Volver a Iniciar Sesión
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default PaginaSolicitudRecuperacion;