// src/components/TabButton.jsx
import React from 'react';

// Estilo dinâmico baseado se a aba está ativa ou não
const getTabStyle = (active) => `
  px-4 py-2 rounded border-2 cursor-pointer font-bold transition-all flex items-center gap-2
  ${active 
    ? 'bg-[#f8b75d] border-[#c27c2e] text-[#4a3728] translate-y-1' 
    : 'bg-[#d3c697] border-[#9c8c64] hover:bg-[#e6dcb5]'}
`;

export default function TabButton({ id, icon, label, active, onClick }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      aria-controls={`${id}-panel`}
      id={`${id}-tab`}
      className={getTabStyle(active)}
      onClick={() => onClick(id)}
      tabIndex={0}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}