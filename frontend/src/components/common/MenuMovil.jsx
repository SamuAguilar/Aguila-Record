import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext'; 

const MenuMovil = ({ estaAbierto, cerrarMenu }) => {
    const { esAutenticado, usuario, cerrarSesion, rol } = useAuth(); 
    
    const linkClasses = "block text-lg py-3 px-4 rounded-lg transition duration-150 font-semibold";
    const activeLinkClasses = "bg-yellow-500 text-gray-950 shadow-lg";
    const defaultLinkClasses = "text-gray-300 hover:bg-gray-700 hover:text-white";
    
    const perfilLink = rol === 'Administrador' ? '/admin/dashboard' : '/user/perfil';

    const getNavLinkClass = ({ isActive }) => 
        `${linkClasses} ${isActive ? activeLinkClasses : defaultLinkClasses}`;
        
    return (
        <>
            {/* Overlay */}
            {estaAbierto && (
                <div 
                    className="fixed inset-0 bg-black opacity-50 z-40 md:hidden" 
                    onClick={cerrarMenu}
                ></div>
            )}
            
            {/* Contenedor del Menú */}
            <div 
                className={`
                    fixed top-0 left-0 h-full w-64 bg-gray-950 p-6 z-50 
                    transform transition-transform duration-300 ease-in-out
                    md:hidden
                    ${estaAbierto ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                {/* Cabecera del Menú */}
                <div className="flex justify-between items-center mb-10 border-b border-gray-700 pb-3">
                    <h2 className="text-2xl font-extrabold text-yellow-500 tracking-wider">
                        MENÚ
                    </h2>
                    <button onClick={cerrarMenu} className="text-white hover:text-yellow-500 focus:outline-none">
                        {/* Icono Cerrar */}
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <nav className="space-y-2">
                    <NavLink to="/" className={getNavLinkClass} onClick={cerrarMenu}>Inicio</NavLink>
                    <NavLink to="/cotizador" className={getNavLinkClass} onClick={cerrarMenu}>Cotizador</NavLink>
                    <a href="/sobrenosotros" className={`${defaultLinkClasses} ${linkClasses}`} onClick={cerrarMenu}>Sobre Nosotros</a>
                    <a href="/contacto" className={`${defaultLinkClasses} ${linkClasses}`} onClick={cerrarMenu}>Contacto</a>
                    
                    <div className="pt-4 mt-4 border-t border-gray-800 space-y-2">
                        {esAutenticado ? (
                            <>
                                {usuario && (
                                    <Link to={perfilLink} className={`flex items-center ${defaultLinkClasses} ${linkClasses}`} onClick={cerrarMenu}>
                                        {/* Icono User SVG */}
                                        <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                        Hola, {usuario.nombre?.split(' ')[0] || 'Usuario'}
                                    </Link>
                                )}
                                <button
                                    onClick={() => { cerrarSesion(); cerrarMenu(); }}
                                    className="w-full text-left bg-red-600 hover:bg-red-700 text-white py-3 px-4 font-bold rounded-lg transition flex items-center"
                                >
                                    {/* Icono Salir */}
                                    <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                                    Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <Link 
                                to="/iniciar-sesion" 
                                className="w-full text-center bg-yellow-500 hover:bg-yellow-600 text-gray-900 py-3 px-4 font-bold rounded-lg transition block"
                                onClick={cerrarMenu}
                            >
                                Iniciar Sesión
                            </Link>
                        )}
                    </div>
                </nav>
            </div>
        </>
    );
};

export default MenuMovil;