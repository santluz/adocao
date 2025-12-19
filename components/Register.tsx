
import React, { useState } from 'react';
import { View } from '../types';

interface RegisterProps {
  onNavigate: (view: View) => void;
  onRegister: (name: string, email: string) => void;
}

const Register: React.FC<RegisterProps> = ({ onNavigate, onRegister }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password && agree) {
      onRegister(name, email);
    }
  };

  return (
    <div className="relative min-h-screen bg-background-dark flex flex-col overflow-x-hidden">
      <div className="fixed top-[-10%] right-[-10%] w-[300px] h-[300px] bg-primary/30 blur-[80px] rounded-full opacity-40"></div>
      <div className="fixed bottom-[10%] left-[-10%] w-[250px] h-[250px] bg-blue-500/20 blur-[80px] rounded-full opacity-40"></div>
      
      <div className="relative flex h-full min-h-screen w-full flex-col z-10 max-w-md mx-auto">
        <div className="flex items-center p-4 pb-2 justify-between">
          <button 
            onClick={() => onNavigate('login')}
            className="text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <div className="flex w-12 items-center justify-end">
            <button className="text-primary text-base font-bold tracking-[0.015em]">Ajuda</button>
          </div>
        </div>

        <div className="px-6 pt-4 pb-6">
          <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight mb-2">Crie sua conta</h1>
          <p className="text-neutral-400 text-base">
            Encontre seu novo melhor amigo. Preencha os dados abaixo para começar.
          </p>
        </div>

        <form className="flex flex-col gap-5 px-6 pb-4 flex-1" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1.5">
            <span className="text-white text-base font-medium ml-1">Nome completo</span>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none group-focus-within:text-primary transition-colors material-symbols-outlined">person</span>
              <input 
                className="w-full rounded-full text-white focus:ring-2 focus:ring-primary/50 border border-border-green bg-surface-dark focus:border-primary h-14 placeholder:text-text-muted pl-12 pr-4 text-base font-normal transition-all" 
                placeholder="Digite seu nome" 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-white text-base font-medium ml-1">E-mail</span>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none group-focus-within:text-primary transition-colors material-symbols-outlined">mail</span>
              <input 
                className="w-full rounded-full text-white focus:ring-2 focus:ring-primary/50 border border-border-green bg-surface-dark focus:border-primary h-14 placeholder:text-text-muted pl-12 pr-4 text-base font-normal transition-all" 
                placeholder="exemplo@email.com" 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-white text-base font-medium ml-1">Senha</span>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none group-focus-within:text-primary transition-colors material-symbols-outlined">lock</span>
              <input 
                className="w-full rounded-full text-white focus:ring-2 focus:ring-primary/50 border border-border-green bg-surface-dark focus:border-primary h-14 placeholder:text-text-muted pl-12 pr-12 text-base font-normal transition-all" 
                placeholder="Mínimo 8 caracteres" 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors focus:outline-none"
              >
                <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility' : 'visibility_off'}</span>
              </button>
            </div>
          </label>

          <div className="flex items-center gap-2 mt-2 px-1">
            <input 
              className="rounded border-border-green text-primary focus:ring-primary bg-transparent w-5 h-5 cursor-pointer" 
              id="terms" 
              type="checkbox" 
              required
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label className="text-sm text-neutral-400 cursor-pointer select-none" htmlFor="terms">
              Li e concordo com os <button type="button" className="text-primary hover:underline">Termos de Uso</button>.
            </label>
          </div>

          <div className="mt-auto pb-8 pt-4">
            <button 
              type="submit"
              disabled={!agree}
              className="w-full bg-primary hover:bg-green-400 text-background-dark font-bold text-lg h-14 rounded-full shadow-[0_0_20px_rgba(25,230,111,0.3)] hover:shadow-[0_0_30px_rgba(25,230,111,0.5)] transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cadastrar
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <div className="relative flex py-6 items-center">
              <div className="flex-grow border-t border-neutral-700"></div>
              <span className="flex-shrink-0 mx-4 text-neutral-400 text-sm">ou continue com</span>
              <div className="flex-grow border-t border-neutral-700"></div>
            </div>
            <div className="flex justify-center gap-4 mb-6">
              {['google', 'apple'].map(plat => (
                <button key={plat} type="button" className="h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-white">{plat === 'apple' ? 'apple' : 'google'}</span>
                </button>
              ))}
            </div>
            <p className="text-center text-neutral-400 text-base">
              Já tem uma conta? <button onClick={() => onNavigate('login')} className="text-primary font-bold hover:underline ml-1">Entre aqui</button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
