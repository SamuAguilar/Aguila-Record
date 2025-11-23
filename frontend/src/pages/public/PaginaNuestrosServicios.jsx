import React from 'react';
import { Link } from 'react-router-dom';

const PaginaNuestrosServicios = () => {
    const serviciosMock = [
        { name: "Grabación Profesional", desc: "Captura tu sonido con equipos de estudio de clase mundial y ambiente acústico optimizado." },
        { name: "Mezcla y Masterización", desc: "Dale a tus pistas el toque final de calidad que las hará sonar en cualquier plataforma." },
        { name: "Producción Ejecutiva", desc: "Asesoramiento completo en la dirección musical, arreglos y desarrollo artístico." },
    ];

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-yellow-500 mb-6 border-b border-gray-700 pb-3">Nuestros Servicios</h1>
                <p className="text-lg text-gray-300 mb-8">
                    Ofrecemos un catálogo completo de servicios para cualquier etapa de tu proyecto musical.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {serviciosMock.map((servicio, index) => (
                        <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-xl border border-gray-700 hover:border-yellow-500 transition-colors">
                            <h2 className="text-xl font-bold text-yellow-500 mb-2">{servicio.name}</h2>
                            <p className="text-gray-300 text-sm">{servicio.desc}</p>
                        </div>
                    ))}
                </div>
                
                <div className="mt-10 text-center">
                    <p className="text-lg text-gray-400">¿Listo para empezar? <Link to="/cotizador" className="text-yellow-500 hover:text-yellow-400 font-bold underline">¡Cotiza tu proyecto ahora!</Link></p>
                </div>
            </div>
        </div>
    );
};

export default PaginaNuestrosServicios;