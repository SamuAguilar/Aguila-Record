
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext'; 
import { useNavigate, Link, useLocation } from 'react-router-dom';
import MusicWaves from '../../components/common/MusicWaves';

const PaginaLogin = () => {
    // Obtenemos funciones y estados de autenticación
    const { iniciarSesion, esAutenticado, rol } = useAuth(); 
    const navigate = useNavigate();
    const location = useLocation(); 

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const [mensajeUrgente, setMensajeUrgente] = useState('');

    // Estados de bloqueo
    const [estaBloqueado, setEstaBloqueado] = useState(false);
    const [tiempoBloqueoRestante, setTiempoBloqueoRestante] = useState(0); 

    const formatearTiempo = (segundos) => {
        const min = Math.floor(segundos / 60);
        const sec = segundos % 60;
        return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    };

    // 1. Lógica de Redirección y Chequeo Inicial
    useEffect(() => {
        if (esAutenticado && rol) { 
            const path = rol === 'Administrador' ? '/admin/dashboard' : '/user/perfil';
            const destino = location.state?.from || path;
            navigate(destino, { replace: true });
            return;
        }

        if (location.state?.mensajeUrgente) {
            setMensajeUrgente(location.state.mensajeUrgente);
            navigate(location.pathname, { replace: true, state: {} });
        }

        // Persistencia del bloqueo
        const finBloqueo = localStorage.getItem('finBloqueo');
        if (finBloqueo) {
            const tiempoRestante = finBloqueo - Date.now();
            if (tiempoRestante > 1000) {
                setEstaBloqueado(true);
                setTiempoBloqueoRestante(Math.ceil(tiempoRestante / 1000));
                setError(`Tu cuenta está bloqueada por demasiados intentos fallidos. Tiempo restante:`);
            } else {
                localStorage.removeItem('finBloqueo');
                setEstaBloqueado(false);
            }
        }
    }, [esAutenticado, rol, navigate, location]);

    // 2. Contador de Bloqueo
    useEffect(() => {
        let timer;
        if (estaBloqueado && tiempoBloqueoRestante > 0) {
            timer = setInterval(() => {
                setTiempoBloqueoRestante(prev => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        setEstaBloqueado(false);
                        localStorage.removeItem('finBloqueo');
                        setError(null);
                        setMensajeUrgente('El bloqueo de tu cuenta ha expirado. Intenta iniciar sesión de nuevo.');
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => { if (timer) clearInterval(timer); };
    }, [estaBloqueado, tiempoBloqueoRestante]);

    //  Manejo del Envío
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setMensajeUrgente(null);
        setCargando(true);

        if (estaBloqueado) {
            setCargando(false);
            setError(`Cuenta bloqueada. Inténtalo de nuevo en ${formatearTiempo(tiempoBloqueoRestante)}.`);
            return;
        }

        try {

            const res = await iniciarSesion(email, password);
            

            localStorage.removeItem('finBloqueo'); 


        } catch (err) {
            const mensajeError = err.response?.data?.mensaje || 'Error desconocido al intentar iniciar sesión.';
            

            if (err.response && err.response.status === 403 && err.response.data.bloqueado) {
                const minutos = err.response.data.minutosRestantes || 15;
                
                const finBloqueo = Date.now() + minutos * 60 * 1000;
                localStorage.setItem('finBloqueo', finBloqueo);

                setEstaBloqueado(true);
                const restanteSegundos = Math.ceil((finBloqueo - Date.now()) / 1000);
                setTiempoBloqueoRestante(restanteSegundos); 

                setError(mensajeError + ` Tiempo restante:`);
            } else {
                setError(mensajeError);
            }
        } finally {
            setCargando(false);
        }
    };
    
    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900/10">
            <MusicWaves />
            <div className="w-full max-w-md bg-gray-800 shadow-2xl rounded-xl p-8">
                
                <h1 className="text-4xl font-extrabold text-yellow-500 text-center mb-6">Águila Récords</h1>
                <h2 className="text-2xl font-semibold text-white text-center mb-6 border-b border-gray-700 pb-3">Acceso a Usuarios</h2>

                {mensajeUrgente && (
                    <div className="p-4 mb-4 text-sm text-green-100 bg-green-600 rounded-lg" role="alert">
                        {mensajeUrgente}
                    </div>
                )}
                
                {error && (
                    <div className={`p-4 mb-4 text-sm rounded-lg ${estaBloqueado ? 'text-red-100 bg-red-800' : 'text-yellow-100 bg-yellow-600'}`} role="alert">
                        {estaBloqueado && <i className="fas fa-lock mr-2"></i>}
                        <span className="font-medium">{error}</span>
                        {estaBloqueado && <span className="ml-2 font-extrabold">{formatearTiempo(tiempoBloqueoRestante)}</span>}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grupo-control">
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                        <input 
                            type="email" 
                            id="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                            disabled={estaBloqueado}
                        />
                    </div>
                    <div className="grupo-control">
                        <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">Contraseña</label>
                        <input 
                            type="password" 
                            id="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            className="w-full p-3 bg-gray-700 text-white border border-gray-600 rounded-lg placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring focus:ring-yellow-500 focus:ring-opacity-50 transition duration-150"
                            disabled={estaBloqueado}
                        />
                    </div>
                    
                    <button 
                        type="submit" 
                        disabled={cargando || estaBloqueado} 
                        className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-lg"
                    >
                        {estaBloqueado ? 'Cuenta Bloqueada' : cargando ? 'Accediendo...' : 'Iniciar Sesión'}
                    </button>
                </form>

                <p className="text-center text-gray-400 mt-6">
                    ¿No tienes cuenta? 
                    <Link to="/registrate" className="text-yellow-500 hover:text-yellow-400 font-semibold ml-1 transition duration-150">
                        Regístrate
                    </Link>
                </p>

                <p className="text-center mt-3">
                    <Link to="/solicitar-recuperacion" className="text-xs text-yellow-600 hover:text-yellow-500 transition duration-150">
                        ¿Olvidaste tu contraseña?
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default PaginaLogin;