import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext'; 
import MenuMovil from './MenuMovil';

const Header = () => {
    const [menuAbierto, setMenuAbierto] = useState(false);
    // Obtenemos el usuario y el estado de autenticación
    const { esAutenticado, usuario, cerrarSesion, rol } = useAuth();
    const navigate = useNavigate();

    const abrirMenu = () => setMenuAbierto(true);
    const cerrarMenu = () => setMenuAbierto(false);

    const handleCerrarSesion = () => {
        cerrarSesion();
        navigate('/', { replace: true });
    };

    // Estilos de NavLink 
    const linkClasses = "text-gray-300 hover:text-yellow-500 transition-all duration-300 py-2 px-3 lg:px-4 font-medium";
    const activeLinkClasses = "text-yellow-500 border-b-2 border-yellow-500";

    const getNavLinkClass = ({ isActive }) => 
        `${linkClasses} ${isActive ? activeLinkClasses : ''}`;

    const perfilLink = rol === 'Administrador' ? '/admin/dashboard' : '/user/perfil';

    return (
        <header className="sticky top-0 z-30 bg-gray-900 border-b border-gray-800 shadow-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    
                    {/* Logotipo */}
                    <Link to="/" className="text-2xl font-extrabold text-yellow-500 tracking-wider hover:text-yellow-400 transition-colors">
                        ÁGUILA R.
                    </Link>

                    {/* Navegación Principal */}
                    <nav className="hidden md:flex space-x-1 lg:space-x-4 items-center">
                        <NavLink to="/" className={getNavLinkClass}>Inicio</NavLink>
                        <NavLink to="/cotizador" className={getNavLinkClass}>Cotizador</NavLink>
                        <NavLink to="/sobrenosotros" className={getNavLinkClass}>Sobre Nosotros</NavLink>
                        <NavLink to="/contacto" className={getNavLinkClass}>Contacto</NavLink>
                        
                        {/* Botones Condicionales */}
                        {!esAutenticado ? (
                            <Link 
                                to="/iniciar-sesion" 
                                className="ml-6 px-5 py-2 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-500/20 transition duration-200"
                            >
                                Iniciar Sesión
                            </Link>
                        ) : (
                            <>
                                {usuario && (
                                    <Link to={perfilLink} className="flex items-center space-x-2 ml-6 text-white hover:text-yellow-500 transition duration-150 group">
                                        {/* Icono Usuario (SVG) */}
                                        <svg className="w-6 h-6 text-gray-400 group-hover:text-yellow-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span className="text-base font-semibold truncate max-w-[120px]">
                                          
                                            Hola, {usuario.nombre || 'Usuario'}
                                        </span>
                                    </Link>
                                )}
                                
                                <button
                                    onClick={handleCerrarSesion}
                                    className="ml-4 px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-lg hover:bg-red-500 transition duration-200 flex items-center shadow-md"
                                >
                                    {/* Icono Salir */}
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                    </svg>
                                    Salir
                                </button>
                            </>
                        )}
                    </nav>
                    
                    {/* Botón del Menú Móvil  */}
                    <div className="md:hidden">
                        <button 
                            onClick={abrirMenu} 
                            className="text-white p-2 rounded-md hover:bg-gray-800 hover:text-yellow-500 transition duration-150 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                            aria-label="Abrir menú"
                        >
                            {/* Icono Hamburguesa */}
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Renderizar el Menú Móvil */}
            <MenuMovil estaAbierto={menuAbierto} cerrarMenu={cerrarMenu} />
        </header>
    );
};

export default Header;