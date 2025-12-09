// src/components/Header.jsx
import React from 'react';
import { theme } from '../styles/theme';

export default function Header() {
  return (
    <header 
      style={{ backgroundColor: theme.colors.headerBg, borderColor: theme.colors.headerBorder }}
      className="text-white p-4 border-b-4 rounded-t-lg text-center shadow-md mb-6 w-full max-w-4xl" 
      role="banner"
    >
      <h1 className="text-3xl font-bold drop-shadow-md">🌾 Valle do Código 🌾</h1>
      <p className="text-sm opacity-90">Projeto Final Frontend III</p>
    </header>
  );
}