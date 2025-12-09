// src/pages/CameraScreen.jsx
import React, { useState, useRef, useEffect } from 'react';
import { theme } from '../styles/theme';

export default function CameraScreen() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isStreamActive, setIsStreamActive] = useState(false);
  const [lastPhoto, setLastPhoto] = useState(null);

  // Iniciar Câmera (Aula 5)
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsStreamActive(true);
      }
    } catch (err) {
      alert("Erro ao acessar câmera: " + err.message);
    }
  };

  // Tirar Foto (Copiar video frame para canvas)
  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      // Desenha o frame atual do vídeo no canvas
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      // Efeito Stardew (filtro amarelado)
      ctx.fillStyle = "rgba(255, 230, 0, 0.1)"; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const imageURL = canvas.toDataURL('image/png');
      setLastPhoto(imageURL);

      // Persistir na Galeria (LocalStorage compartilhado)
      const existingPhotos = JSON.parse(localStorage.getItem('stardew-gallery')) || [];
      localStorage.setItem('stardew-gallery', JSON.stringify([imageURL, ...existingPhotos]));
    }
  };

  // Cleanup: Desligar câmera ao sair
  useEffect(() => {
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <section id="camera-panel" role="tabpanel" className="flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4 text-[#8b4513]">Câmera da Fazenda</h2>
      
      <div className="relative border-8 border-[#333] rounded-lg overflow-hidden bg-black mb-4 w-full max-w-[500px] aspect-video flex items-center justify-center">
        {!isStreamActive && <p className="text-white">Câmera desligada</p>}
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className={`w-full h-full object-cover ${isStreamActive ? 'block' : 'hidden'}`}
        />
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {!isStreamActive ? (
        <button onClick={startCamera} className={theme.classes.button}>Ligar Câmera</button>
      ) : (
        <button onClick={takePhoto} className={theme.classes.button}>📸 Tirar Foto</button>
      )}

      {lastPhoto && (
        <div className="mt-4 p-2 bg-white border border-[#ccc] rotate-2 shadow-lg">
          <p className="text-xs text-center mb-1">Última captura:</p>
          <img src={lastPhoto} alt="Captura recente" className="w-48 h-auto" />
        </div>
      )}
    </section>
  );
}