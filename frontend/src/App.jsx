
import { BrowserRouter as Router, Routes, Route, Navigate, Link, Outlet } from 'react-router-dom';

// Componentes Comunes
import Header from './components/common/Header';
import Chat from "./components/common/Chat"; 



// Vistas Públicas
import PaginaInicio from './pages/public/PaginaInicio';
import PaginaCotizador from './pages/public/PaginaCotizador';
import PaginaSobreNosotros from './pages/public/PaginaSobreNosotros';
import PaginaContacto from './pages/public/PaginaContacto';

// Vistas de Autenticación
import PaginaLogin from './pages/auth/PaginaLogin';
import PaginaRegistro from './pages/auth/PaginaRegistro';
import PaginaVerificacion from './pages/auth/PaginaVerificacion';
import PaginaSolicitudRecuperacion from './pages/auth/PaginaSolicitudRecuperacion';
import PaginaRestablecerContrasena from './pages/auth/PaginaRestablecerContrasena';

// Vistas Protegidas (Usuario)
import PaginaPerfil from './pages/user/PaginaPerfil';
import PaginaHistorialSolicitudes from './pages/user/PaginaHistorialSolicitudes';

// Vistas Protegidas (Admin )
import PaginaDashboard, { PaginaInicioAdmin, PaginaServicios, PaginaSolicitudes, PaginaUsuariosAdmin } from './pages/admin/PaginaDashboard';

// Componente de protección
import RutaPrivada from './components/common/RutaPrivada';

// LAYOUT PÚBLICO 
const PublicLayout = () => {
    return (
        <>
            <Header />
            <Chat />
            <Outlet /> {/* Aquí se renderizan las rutas hijas */}

        </>
    );
};

function App() {
    return (
        <Router>
            <Routes>

                <Route path="/admin" element={<RutaPrivada rolRequerido="Administrador" />}>
                    <Route index element={<Navigate to="dashboard" replace />} />
                    <Route path="dashboard" element={<PaginaDashboard />}>
                        <Route index element={<PaginaInicioAdmin />} />

                        <Route path="perfil" element={<PaginaPerfil />} />

                        <Route path="servicios" element={<PaginaServicios />} />
                        <Route path="solicitudes" element={<PaginaSolicitudes />} />

                        <Route path="usuarios" element={<PaginaUsuariosAdmin />} />
                    </Route>
                </Route>

                <Route element={<PublicLayout />}>

                    {/* Públicas Generales */}
                    <Route path="/" element={<PaginaInicio />} />
                    <Route path="/cotizador" element={<PaginaCotizador />} />
                    <Route path="/sobrenosotros" element={<PaginaSobreNosotros />} />
                    <Route path="/contacto" element={<PaginaContacto />} />

                    {/* Autenticación */}
                    <Route path="/iniciar-sesion" element={<PaginaLogin />} />
                    <Route path="/registrate" element={<PaginaRegistro />} />

                    {/* Rutas de Recuperación y Verificación  */}
                    <Route path="/solicitar-recuperacion" element={<PaginaSolicitudRecuperacion />} />
                    <Route path="/restablecer-contrasena/:token" element={<PaginaRestablecerContrasena />} />
                    <Route path="/verificar-cuenta/:token" element={<PaginaVerificacion />} />

                    {/* Rutas Protegidas de Usuario */}
                    <Route path="/user" element={<RutaPrivada rolRequerido={['Usuario', 'Administrador']} />}>
                        <Route index element={<Navigate to="perfil" replace />} />
                        <Route path="perfil" element={<PaginaPerfil />} />
                        <Route path="solicitudes" element={<PaginaHistorialSolicitudes />} />
                    </Route>

                    {/* Ruta 404 */}
                    <Route path="*" element={
                        <div className="p-10 text-white bg-gray-900 min-h-screen text-center pt-20">
                            <h1 className="text-5xl font-extrabold text-yellow-500 mb-4">404</h1>
                            <h2 className="text-2xl font-bold mb-2">Página No Encontrada</h2>
                            <p className="text-lg text-gray-400 mb-6">
                                Lo sentimos, la ruta que buscas no existe.
                            </p>
                            <Link to="/" className="bg-yellow-500 text-gray-900 px-6 py-3 rounded font-bold hover:bg-yellow-400 transition">
                                Volver al Inicio
                            </Link>
                        </div>
                    } />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;