
import React from 'react';
import MusicWaves from '../../components/common/MusicWaves'; 
import RedesSociales from '../../components/common/RedesSociales';

const PaginaContacto = () => {
    return (
        <div className="fixed top-16 inset-x-0 bottom-0 w-full flex flex-col justify-center items-center text-center overflow-hidden bg-gray-950/10 px-4 sm:px-8">
             <MusicWaves />
            <div className="w-full max-w-lg bg-gray-800 p-8 rounded-xl shadow-2xl">
                <h1 className="text-3xl font-extrabold text-yellow-500 text-center mb-6 border-b border-gray-700 pb-3">Contáctanos</h1>
                
                <p className="text-center text-gray-300 mb-6">
                    Estamos listos para escuchar tu proyecto.
                </p>

                <div className="space-y-4">
                    <div>
                        <h3 className="text-xl font-semibold text-white">Email</h3>
                        <p className="text-yellow-500">contacto@aguilarecords.com</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white">Teléfono</h3>
                        <p className="text-yellow-500">+54 9 11 1234-5678</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white">Ubicación</h3>
                        <p className="text-gray-300">Estudio Central, Mendoza, Argentina</p>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-12 z-20">
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-3">Síguenos</p>
                <RedesSociales />
            </div>
        </div>
    );
};

export default PaginaContacto;