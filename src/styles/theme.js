// src/styles/theme.js

export const theme = {
  colors: {
    background: "#e0d5a6",   // Fundo papel/pergaminho
    panelBg: "#fffae3",      // Fundo dos painéis
    woodDark: "#8b4513",     // Bordas de madeira
    woodLight: "#ccb888",    // Detalhes
    accent: "#cc5500",       // Laranja destaque
    headerBg: "#d9654c",     // Cabeçalho vermelho tijolo
    headerBorder: "#9c3621",
    tabActive: "#f8b75d",    // Aba ativa
    tabInactive: "#d3c697",
    button: "#76c954",       // Verde botão
    buttonBorder: "#3e8e2d",
    danger: "#e65353",       // Vermelho perigo
    textMain: "#4a3728",     // Texto marrom escuro
  },
  classes: {
    // Classes utilitárias do Tailwind para reuso
    container: "min-h-screen bg-[#e0d5a6] font-mono text-[#4a3728] p-4 flex flex-col items-center",
    panel: "bg-[#fffae3] border-4 border-[#8b4513] rounded-lg shadow-xl p-6 w-full max-w-4xl relative",
    input: "w-full p-2 border-2 border-[#8b4513] bg-[#fff] rounded mb-2 focus:outline-none focus:border-[#f8b75d]",
    button: "bg-[#76c954] border-b-4 border-[#3e8e2d] text-white font-bold py-2 px-4 rounded active:border-b-0 active:translate-y-1 transition-all",
    card: "bg-white border-2 border-[#ccb888] rounded p-3 shadow-sm flex flex-col items-center text-center",
    errorText: "text-red-600 text-sm mt-1 font-bold",
  }
};