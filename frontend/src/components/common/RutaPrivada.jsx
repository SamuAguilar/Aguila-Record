import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const RutaPrivada = ({ rolRequerido }) => {
    const { esAutenticado, rol, cargando } = useAuth();

    //  Espera a que termine la carga inicial del token
    if (cargando) {
        return <div className="p-10 text-center text-white">Verificando sesión...</div>;
    }
    
    // Si no está logeado, mandar al Login
    if (!esAutenticado) {
        return <Navigate to="/iniciar-sesion" replace />;
    }

    //  Verificación de Rol 
    if (rolRequerido) {
        if (Array.isArray(rolRequerido)) {
            if (!rolRequerido.includes(rol)) {
                return <Navigate to="/" replace />;
            }
        } 
        else {
            if (rol !== rolRequerido) {
                return <Navigate to="/" replace />;
            }
        }
    }

    // 4. Acceso concedido
    return <Outlet />;
};

export default RutaPrivada;