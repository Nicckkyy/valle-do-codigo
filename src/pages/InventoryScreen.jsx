// src/pages/InventoryScreen.jsx
import React, { useState, useEffect } from 'react';
import { theme } from '../styles/theme';
import { Trash2 } from 'lucide-react'; // Instale: npm install lucide-react

export default function InventoryScreen() {
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState('');

  // Carrega inventário ao montar componente
  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem('stardew-inventory')) || [];
    setItems(savedItems);
  }, []);

  // Salva no LocalStorage sempre que 'items' mudar
  useEffect(() => {
    localStorage.setItem('stardew-inventory', JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (!newItem.trim()) return;
    const item = { id: Date.now(), name: newItem, icon: '🥕' };
    setItems([...items, item]);
    setNewItem('');
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <section id="inventory-panel" role="tabpanel">
      <h2 className="text-2xl font-bold mb-4 text-[#8b4513] border-b-2 border-[#ccb888] pb-2">Baú de Itens</h2>
      
      <div className="flex gap-2 mb-6">
        <input 
          type="text" 
          placeholder="Ex: Abóboras de Ouro" 
          className={theme.classes.input}
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
          aria-label="Nome do novo item"
        />
        <button onClick={addItem} className={theme.classes.button}>Adicionar</button>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <li key={item.id} className={theme.classes.card}>
            <span className="text-4xl mb-2" role="img" aria-label="ícone">{item.icon}</span>
            <span className="font-bold truncate w-full">{item.name}</span>
            <button 
              onClick={() => removeItem(item.id)} 
              className="bg-[#e65353] border-b-4 border-[#a83232] text-white py-1 px-3 rounded text-sm mt-2 w-full flex justify-center items-center gap-2"
              aria-label={`Remover ${item.name}`}
            >
              <Trash2 size={16} /> Descartar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}