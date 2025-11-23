import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext'; 

const SidebarAdmin = () => {
    const { cerrarSesion } = useAuth(); 

    return (
        <aside className="
            w-64 bg-gray-950 p-6 flex flex-col justify-between min-h-screen 
            fixed top-0 left-0 z-40
            hidden lg:flex
            border-r border-gray-800
        ">
            <div>
                <h2 className="text-3xl font-extrabold text-yellow-500 mb-10 tracking-widest">
                    ÁGUILA R.
                </h2>
                
                <nav className="space-y-2">
                    <NavLink 
                        to="/admin/dashboard" 
                        className={({ isActive }) => `flex items-center space-x-3 py-2.5 px-4 rounded-lg transition duration-200 font-semibold text-base ${isActive ? 'bg-yellow-500 text-gray-950 shadow-lg shadow-yellow-500/30' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
                        end
                    >
                        <i className="fas fa-home"></i> <span>Inicio</span>
                    </NavLink>


                    <NavLink 
                        to="/admin/dashboard/perfil" 
                        className={({ isActive }) => `flex items-center space-x-3 py-2.5 px-4 rounded-lg transition duration-200 font-semibold text-base ${isActive ? 'bg-yellow-500 text-gray-950 shadow-lg shadow-yellow-500/30' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <i className="fas fa-user-circle"></i> <span>Mi Perfil</span>
                    </NavLink>
                    
                    <div className="pt-4 pb-2">
                        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Gestión</p>
                    </div>

                    <NavLink 
                        to="/admin/dashboard/servicios" 
                        className={({ isActive }) => `flex items-center space-x-3 py-2.5 px-4 rounded-lg transition duration-200 font-semibold text-base ${isActive ? 'bg-yellow-500 text-gray-950 shadow-lg shadow-yellow-500/30' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <i className="fas fa-tools"></i> <span>Servicios</span>
                    </NavLink>
                    
                    <NavLink 
                        to="/admin/dashboard/solicitudes" 
                        className={({ isActive }) => `flex items-center space-x-3 py-2.5 px-4 rounded-lg transition duration-200 font-semibold text-base ${isActive ? 'bg-yellow-500 text-gray-950 shadow-lg shadow-yellow-500/30' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <i className="fas fa-envelope-open-text"></i> <span>Solicitudes</span>
                    </NavLink>

                    {/* GESTIÓN DE USUARIOS */}
                    <NavLink 
                        to="/admin/dashboard/usuarios" 
                        className={({ isActive }) => `flex items-center space-x-3 py-2.5 px-4 rounded-lg transition duration-200 font-semibold text-base ${isActive ? 'bg-yellow-500 text-gray-950 shadow-lg shadow-yellow-500/30' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <i className="fas fa-users-cog"></i> <span>Usuarios</span>
                    </NavLink>
                </nav>
            </div>
            
            <button 
                onClick={cerrarSesion} 
                className="w-full mt-10 py-2.5 px-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition duration-200 shadow-md hover:shadow-lg"
            >
                Cerrar Sesión
            </button>
        </aside>
    );
};

export default SidebarAdmin;