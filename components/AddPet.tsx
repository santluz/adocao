
import React, { useState } from 'react';
import { Pet } from '../types';
import { generatePetDescription } from '../services/geminiService';

interface AddPetProps {
  onBack: () => void;
  onAdd: (pet: Omit<Pet, 'id' | 'status'>) => void;
}

const AddPet: React.FC<AddPetProps> = ({ onBack, onAdd }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<'Cão' | 'Gato'>('Cão');
  const [breed, setBreed] = useState('');
  const [age, setAge] = useState('');
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateAI = async () => {
    if (!name || !breed || !age) {
      alert('Por favor, preencha o nome, raça e idade primeiro.');
      return;
    }
    setIsGenerating(true);
    const desc = await generatePetDescription({ name, breed, type, age });
    setDescription(desc);
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      name,
      type,
      breed,
      age,
      description,
      imageUrl: `https://picsum.photos/seed/${name || 'pet'}/400/400`
    });
  };

  return (
    <div className="bg-background-dark min-h-screen text-white p-6 font-display">
      <div className="flex items-center mb-8">
        <button onClick={onBack} className="size-12 rounded-full hover:bg-white/10 flex items-center justify-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-2xl font-bold ml-4">Adicionar Novo Pet</h1>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-md mx-auto">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-text-secondary ml-1">Nome</span>
          <input 
            className="h-14 bg-surface-dark border border-border-green rounded-xl px-5 focus:ring-1 focus:ring-primary focus:border-primary outline-none" 
            placeholder="Nome do pet" 
            required 
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </label>

        <div className="flex gap-4">
          <label className="flex-1 flex flex-col gap-2">
            <span className="text-sm font-semibold text-text-secondary ml-1">Espécie</span>
            <select 
              className="h-14 bg-surface-dark border border-border-green rounded-xl px-4 focus:ring-1 focus:ring-primary focus:border-primary outline-none"
              value={type}
              onChange={e => setType(e.target.value as any)}
            >
              <option value="Cão">Cão</option>
              <option value="Gato">Gato</option>
            </select>
          </label>
          <label className="flex-1 flex flex-col gap-2">
            <span className="text-sm font-semibold text-text-secondary ml-1">Idade</span>
            <input 
              className="h-14 bg-surface-dark border border-border-green rounded-xl px-5 focus:ring-1 focus:ring-primary focus:border-primary outline-none" 
              placeholder="Ex: 2 anos" 
              required
              value={age}
              onChange={e => setAge(e.target.value)}
            />
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-text-secondary ml-1">Raça</span>
          <input 
            className="h-14 bg-surface-dark border border-border-green rounded-xl px-5 focus:ring-1 focus:ring-primary focus:border-primary outline-none" 
            placeholder="Ex: Golden Retriever" 
            required
            value={breed}
            onChange={e => setBreed(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-2">
          <div className="flex justify-between items-center ml-1">
            <span className="text-sm font-semibold text-text-secondary">Descrição</span>
            <button 
              type="button" 
              onClick={handleGenerateAI}
              disabled={isGenerating}
              className="text-primary text-xs font-bold flex items-center gap-1 hover:underline disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              {isGenerating ? 'Gerando...' : 'Gerar com IA'}
            </button>
          </div>
          <textarea 
            rows={4}
            className="bg-surface-dark border border-border-green rounded-xl p-5 focus:ring-1 focus:ring-primary focus:border-primary outline-none resize-none" 
            placeholder="Conte um pouco sobre este pet..." 
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </label>

        <button 
          type="submit"
          className="h-14 bg-primary text-background-dark font-bold text-lg rounded-full shadow-lg shadow-primary/20 hover:bg-green-400 active:scale-95 transition-all mt-4"
        >
          Confirmar Cadastro
        </button>
      </form>
    </div>
  );
};

export default AddPet;
