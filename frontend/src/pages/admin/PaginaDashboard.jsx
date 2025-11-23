import React from 'react';
import { Outlet } from 'react-router-dom'; 
import SidebarAdmin from '../../components/admin/SidebarAdmin';
import GestionServicios from '../../components/admin/GestionServicios'; 
import GestionSolicitudes from '../../components/admin/GestionSolicitudes'; 
import GestionUsuarios from '../../components/admin/GestionUsuarios'; 



export const PaginaInicioAdmin = () => (
    <div className="p-6 bg-gray-800 rounded-lg shadow-lg border border-gray-700">
        <h2 className="text-xl md:text-2xl font-bold text-yellow-500 mb-2">Bienvenido, Administrador</h2>
        <p className="text-gray-400 text-sm md:text-base">
            Panel de control centralizado. Selecciona una opción del menú para comenzar.
        </p>
    </div>
);

export const PaginaServicios = () => <GestionServicios />;
export const PaginaSolicitudes = () => <GestionSolicitudes />;
export const PaginaUsuariosAdmin = () => <GestionUsuarios />;


// Componente de Layout Principal
const PaginaDashboard = () => {
    return (
        <div className="flex h-screen bg-gray-900 overflow-hidden">
            
            {/* 1. Barra Lateral  */}
            <SidebarAdmin /> 

            {/* 2. Contenido Principal */}
            <main className="flex-grow lg:ml-64 p-4 md:p-6 overflow-y-auto h-full">

                <div className="max-w-6xl mx-auto pb-10">
                    
                    <header className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between border-b border-gray-800 pb-3">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">Panel de Administración</h1>
                            <p className="text-gray-500 mt-1 text-xs md:text-sm">Gestión de Águila Récords</p>
                        </div>

                    </header>

                    <div className="space-y-6">
                        <Outlet />
                    </div>
                    
                </div>
            </main>
        </div>
    );
};

export default PaginaDashboard;