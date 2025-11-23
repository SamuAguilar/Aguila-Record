import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token_aguila') || null);
    const [cargando, setCargando] = useState(true);

    const API_BASE_URL = 'http://localhost:4000/api';

 // Cargar usuario desde localStorage si hay token al iniciar la app
    useEffect(() => {
        const cargarUsuario = async () => {
            if (token) {
                try {
                    const userStorage = localStorage.getItem('usuario_aguila');
                    if (userStorage) {
                        setUsuario(JSON.parse(userStorage));
                    }
                } catch (error) {
                    console.error("Error cargando sesión", error);
                    cerrarSesion();
                }
            }
            setCargando(false);
        };
        cargarUsuario();
    }, [token]);

    // Iniciar sesión y guardar token y usuario
    const iniciarSesion = async (email, password) => {
        try {
            const res = await axios.post(`${API_BASE_URL}/auth/iniciar-sesion`, { email, password });
            
            const { token: newToken, usuario: newUser } = res.data;

            setToken(newToken);
            setUsuario(newUser);
            localStorage.setItem('token_aguila', newToken);
            localStorage.setItem('usuario_aguila', JSON.stringify(newUser));

            return res; 
        } catch (error) {
            throw error;
        }
    };

    // Cerrar sesión y limpiar almacenamiento
    const cerrarSesion = () => {
        setToken(null);
        setUsuario(null);
        localStorage.removeItem('token_aguila');
        localStorage.removeItem('usuario_aguila');
    };

    // Actualizar usuario local sin que haga relogin
    const actualizarUsuarioState = (nuevosDatos) => {
        setUsuario(nuevosDatos);
        localStorage.setItem('usuario_aguila', JSON.stringify(nuevosDatos));
    };

    const value = {
        usuario,
        token,
        iniciarSesion,
        cerrarSesion,
        setDatosSesion: actualizarUsuarioState,
        actualizarUsuarioState,
        esAutenticado: !!token,
        rol: usuario?.rol
    };

    return (
        <AuthContext.Provider value={value}>
            {!cargando && children}
        </AuthContext.Provider>
    );
};