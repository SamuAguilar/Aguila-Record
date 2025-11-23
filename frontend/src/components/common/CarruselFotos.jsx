import { useState } from 'react';

const CarruselFotos = ({ images }) => {
  const [index, setIndex] = useState(0);

  const nextImage = () => setIndex((index + 1) % images.length);
  const prevImage = () => setIndex((index - 1 + images.length) % images.length);

  return (
    <div className="relative w-full max-w-4xl mx-auto mt-10 h-64 md:h-96 overflow-hidden rounded-lg">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`Imagen ${i + 1}`}
          className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <button
        onClick={prevImage}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-yellow-500 text-white p-2 rounded-full shadow"
      >
        &#8592;
      </button>
      <button
        onClick={nextImage}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-yellow-500 text-white p-2 rounded-full shadow"
      >
        &#8594;
      </button>
    </div>
  );
};

export default CarruselFotos;
