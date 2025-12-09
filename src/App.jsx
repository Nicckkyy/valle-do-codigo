// src/App.jsx
import React, { useState, useEffect } from 'react';
import { User, Package, Camera, Image as ImageIcon, Map as MapIcon, WifiOff } from 'lucide-react';
import { theme } from './styles/theme';

// Importação dos componentes separados
import Header from './components/Header';
import TabButton from './components/TabButton';
import ProfileScreen from './pages/ProfileScreen';
import InventoryScreen from './pages/InventoryScreen';
import CameraScreen from './pages/CameraScreen';
import GalleryScreen from './pages/GalleryScreen';
import MapScreen from './pages/MapScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Monitoramento de Rede (Requisito Offline)
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Registro do Service Worker (Se houver build step)
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js')
        .then(() => console.log('SW Registrado'))
        .catch(err => console.log('SW Falhou:', err));
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className={theme.classes.container}>
      <Header />

      {isOffline && (
        <div className="bg-red-500 text-white p-2 rounded mb-4 flex items-center gap-2" role="alert">
          <WifiOff size={20} />
          <span>Modo Offline Ativado</span>
        </div>
      )}

      <main className={theme.classes.panel} role="main">
        {/* Navegação */}
        <nav className="flex flex-wrap gap-2 justify-center mb-6" role="tablist">
          <TabButton id="profile" icon={<User size={18}/>} label="Perfil" active={activeTab === 'profile'} onClick={setActiveTab} />
          <TabButton id="inventory" icon={<Package size={18}/>} label="Inventário" active={activeTab === 'inventory'} onClick={setActiveTab} />
          <TabButton id="camera" icon={<Camera size={18}/>} label="Câmera" active={activeTab === 'camera'} onClick={setActiveTab} />
          <TabButton id="gallery" icon={<ImageIcon size={18}/>} label="Galeria" active={activeTab === 'gallery'} onClick={setActiveTab} />
          <TabButton id="map" icon={<MapIcon size={18}/>} label="Mapa" active={activeTab === 'map'} onClick={setActiveTab} />
        </nav>

        {/* Conteúdo */}
        <div className="min-h-[400px]">
          {activeTab === 'profile' && <ProfileScreen />}
          {activeTab === 'inventory' && <InventoryScreen />}
          {activeTab === 'camera' && <CameraScreen />}
          {activeTab === 'gallery' && <GalleryScreen />}
          {activeTab === 'map' && <MapScreen />}
        </div>
      </main>
    </div>
  );
}