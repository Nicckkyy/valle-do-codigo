// src/pages/MapScreen.jsx
import React, { useState } from 'react';
import { theme } from '../styles/theme';
import { MapPin } from 'lucide-react';

export default function MapScreen() {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = () => {
    setLoading(true);
    setError(null);
    
    if (!navigator.geolocation) {
      setError("Geolocalização não suportada.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          acc: position.coords.accuracy
        });
        setLoading(false);
      },
      (err) => {
        setError("Erro: " + err.message);
        setLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <section id="map-panel" role="tabpanel" className="flex flex-col items-center text-center">
      <h2 className="text-2xl font-bold mb-4 text-[#8b4513]">Mapa do Mundo</h2>
      
      <div className="bg-[#e4e9cd] border-4 border-[#8ba35c] p-8 rounded-lg w-full max-w-md mb-6 min-h-[150px] flex flex-col justify-center items-center">
        {loading && <p className="animate-pulse">Buscando sinal de GPS...</p>}
        {error && <p className="text-red-600 font-bold">{error}</p>}
        
        {location && !loading && (
          <div>
            <MapPin size={48} className="text-[#8b4513] mx-auto mb-2" />
            <p className="text-lg font-bold text-[#3e8e2d]">Você está aqui!</p>
            <p>Lat: {location.lat.toFixed(5)}</p>
            <p>Long: {location.lng.toFixed(5)}</p>
          </div>
        )}
      </div>

      <button onClick={getLocation} className={theme.classes.button}>
        Obter Localização
      </button>
    </section>
  );
}