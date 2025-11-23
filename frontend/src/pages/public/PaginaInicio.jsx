
import React from 'react';
import { Link } from 'react-router-dom';
import MusicWaves from '../../components/common/MusicWaves';
import RedesSociales from '../../components/common/RedesSociales';

const PaginaInicio = () => {
    return (
        <div className="fixed top-16 inset-x-0 bottom-0 w-full flex flex-col justify-center items-center text-center bg-gray-950/10 px-4 sm:px-6">

            {/* Fondo animado */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <MusicWaves />
            </div>

            {/* Contenedor del Hero */}
            <div className="relative z-10 w-full max-w-3xl xl:max-w-5xl flex flex-col items-center justify-center h-full pb-20">

                {/* Logo: Reducido */}
                <p className="text-xs sm:text-sm font-bold text-yellow-500 mb-3 tracking-[0.25em] uppercase">
                    ÁGUILA RÉCORDS
                </p>


                <h1 className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-extrabold text-white leading-tight mb-4 max-w-4xl">
                    Impulsa tu <span className="text-yellow-500">Música</span> al Siguiente Nivel.
                </h1>

                {/* Subtítulo */}
                <p className="text-sm sm:text-base text-gray-300 mb-8 max-w-lg md:max-w-xl leading-relaxed">
                    Ofrecemos servicios de mezcla, masterización y producción musical con calidad de estudio profesional.
                    Calcula tu proyecto en segundos.
                </p>

                {/* CTA */}
                <Link
                    to="/cotizador"
                    className="inline-block px-6 py-3 bg-yellow-500 text-gray-900 text-sm sm:text-base font-bold rounded-full shadow-lg shadow-yellow-500/20 
                               hover:bg-yellow-400 transition duration-300 transform hover:scale-105 mb-4"
                >
                    ¡Cotiza Ahora!
                </Link>
                
                <p className="text-xs text-gray-500">
                    ¿Ya eres cliente? <Link to="/iniciar-sesion" className="text-gray-300 hover:text-yellow-500 font-semibold transition-colors ml-1">Inicia Sesión</Link>
                </p>

            </div>

            {/* Footer  */}
            <div className="absolute bottom-4 sm:bottom-6 z-20 w-full pb-safe"> {/* pb-safe para iPhone */}
                <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-2">SÍGUENOS</p>
                <RedesSociales className="scale-90" />
            </div>

        </div>
    );
};

export default PaginaInicio;