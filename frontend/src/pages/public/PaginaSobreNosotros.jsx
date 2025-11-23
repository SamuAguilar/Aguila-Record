import React from 'react';
import MusicWaves from '../../components/common/MusicWaves'; 
import CarruselFotos from '../../components/common/CarruselFotos';

const PaginaSobreNosotros = () => {
    const images = [
        '/images/foto1.jpg',
        '/images/foto2.jpg',
        '/images/foto3.jpg',
        '/images/foto4.jpg',
        '/images/foto5.jpg'
    ];

    return (
        <div className="min-h-screen bg-gray-900/10 text-white p-8">
            <MusicWaves />
            <div className="max-w-4xl mx-auto mt-20">
                <h1 className="text-4xl font-extrabold text-yellow-500 mb-6 border-b border-gray-700 pb-3">Sobre Nosotros</h1>
                <p className="text-lg text-gray-300 mb-4">
                    Águila Récords es un estudio dedicado a la producción musical y a impulsar talentos emergentes.
                    Combinamos la pasión por el arte con la tecnología más avanzada para llevar tu música al siguiente nivel.
                </p>
                <p className="text-lg text-gray-300 mb-4">
                    Nuestra misión es simple: Ofrecer servicios de alta calidad en mezcla, masterización y producción,
                    manteniendo siempre la visión artística de nuestros clientes.
                </p>
                <p className="text-lg text-gray-300">
                    Contamos con equipos de última generación y software profesional que garantizan un sonido limpio, preciso y potente.
                    Cada instrumento y cada voz se graban y procesan con herramientas diseñadas para capturar la esencia de tu música,
                    asegurando resultados que cumplen con los más altos estándares de la industria.
                </p>
            </div>
            <CarruselFotos images={images} />
        </div>
    );
};

export default PaginaSobreNosotros;
