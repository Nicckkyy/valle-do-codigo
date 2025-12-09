// src/pages/ProfileScreen.jsx
import React, { useState } from 'react';
import { theme } from '../styles/theme';

export default function ProfileScreen() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    // Regex aula 5: validação de email e telefone
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10,11}$/; // Apenas dígitos, 10 ou 11 caracteres

    if (!formData.name) newErrors.name = "O nome é obrigatório.";
    if (!emailRegex.test(formData.email)) newErrors.email = "E-mail inválido.";
    if (!phoneRegex.test(formData.phone)) newErrors.phone = "Telefone deve ter 10 ou 11 dígitos numéricos.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert(`Bem-vindo à fazenda, ${formData.name}!`);
    }
  };

  return (
    <section id="profile-panel" role="tabpanel" aria-labelledby="profile-tab" className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-4 text-[#8b4513] border-b-2 border-[#ccb888] pb-2">Carteira do Fazendeiro</h2>
      
      <form onSubmit={handleSubmit} className="max-w-md mx-auto" noValidate>
        <div className="mb-4">
          <label htmlFor="name" className="block font-bold mb-1">Nome:</label>
          <input
            id="name"
            type="text"
            className={theme.classes.input}
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            aria-invalid={!!errors.name}
          />
          {errors.name && <span className={theme.classes.errorText}>{errors.name}</span>}
        </div>

        <div className="mb-4">
          <label htmlFor="email" className="block font-bold mb-1">E-mail:</label>
          <input
            id="email"
            type="email"
            className={theme.classes.input}
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          {errors.email && <span className={theme.classes.errorText}>{errors.email}</span>}
        </div>

        <div className="mb-4">
          <label htmlFor="phone" className="block font-bold mb-1">Telefone (apenas números):</label>
          <input
            id="phone"
            type="tel"
            className={theme.classes.input}
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})}
            maxLength={11}
          />
          {errors.phone && <span className={theme.classes.errorText}>{errors.phone}</span>}
        </div>

        <button type="submit" className={theme.classes.button}>Salvar Dados</button>
      </form>
    </section>
  );
}