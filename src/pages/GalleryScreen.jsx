// src/pages/GalleryScreen.jsx
import React, { useState, useEffect } from 'react';

export default function GalleryScreen() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    const savedPhotos = JSON.parse(localStorage.getItem('stardew-gallery')) || [];
    setPhotos(savedPhotos);
  }, []);

  return (
    <section id="gallery-panel" role="tabpanel">
      <h2 className="text-2xl font-bold mb-4 text-[#8b4513] border-b-2 border-[#ccb888] pb-2">Álbum de Memórias</h2>
      
      {photos.length === 0 ? (
        <p className="text-center py-10 opacity-60">Nenhuma foto tirada ainda.</p>
      ) : (
        // Simulação da Grid do Material UI usando Tailwind
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {photos.map((imgSrc, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded shadow-md border-2 border-white">
              <img 
                src={imgSrc} 
                alt={`Foto da galeria ${idx + 1}`} 
                className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}