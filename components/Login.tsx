
import React, { useState } from 'react';
import { View } from '../types';

interface LoginProps {
  onNavigate: (view: View) => void;
  onLogin: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onNavigate, onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin(email);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Decorative Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[40%] bg-primary/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[10%] -right-[10%] w-[60%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full"></div>
      </div>

      <main className="relative z-10 flex-1 flex flex-col w-full max-w-md mx-auto px-6 py-12 justify-center">
        <div className="w-full mb-8 relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent z-10 rounded-[2rem]"></div>
          <div 
            className="w-full h-64 bg-center bg-cover bg-no-repeat rounded-[2rem] shadow-2xl shadow-primary/10 overflow-hidden transform transition-transform duration-700 hover:scale-[1.02]" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=1000')` }}
          />
          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center">
            <div className="bg-surface-dark/80 backdrop-blur-md border border-border-green/50 px-4 py-2 rounded-full flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">pets</span>
              <span className="text-sm font-semibold tracking-wide text-white">PetPal</span>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-3">Bem-vindo de volta</h1>
          <p className="text-text-muted text-base leading-relaxed max-w-[80%] mx-auto">
            Entre para continuar sua jornada de adoção e encontrar seu novo melhor amigo.
          </p>
        </div>

        <form className="flex flex-col gap-5 w-full" onSubmit={handleSubmit}>
          <div className="group">
            <div className="relative flex items-center w-full rounded-xl bg-surface-dark border border-border-green focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-all duration-300">
              <input 
                className="w-full h-14 bg-transparent border-none text-white placeholder-text-muted px-5 focus:ring-0 focus:outline-none rounded-xl" 
                placeholder="Endereço de E-mail" 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="pr-5 flex items-center justify-center text-text-muted group-focus-within:text-primary transition-colors">
                <span className="material-symbols-outlined">mail</span>
              </div>
            </div>
          </div>

          <div className="group">
            <div className="relative flex items-center w-full rounded-xl bg-surface-dark border border-border-green focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/50 transition-all duration-300">
              <input 
                className="w-full h-14 bg-transparent border-none text-white placeholder-text-muted px-5 focus:ring-0 focus:outline-none rounded-xl" 
                placeholder="Senha" 
                type={showPassword ? "text" : "password"} 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div 
                className="pr-5 flex items-center justify-center text-text-muted group-focus-within:text-primary transition-colors cursor-pointer hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="material-symbols-outlined">{showPassword ? 'visibility' : 'visibility_off'}</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">
              Esqueceu a Senha?
            </button>
          </div>

          <button 
            className="w-full h-14 mt-2 bg-primary hover:bg-primary-dark text-background-dark font-bold text-lg rounded-full transition-all duration-300 transform active:scale-95 shadow-lg shadow-primary/20 flex items-center justify-center gap-2" 
            type="submit"
          >
            Entrar
          </button>
        </form>

        <div className="relative flex py-8 items-center">
          <div className="flex-grow border-t border-border-green/50"></div>
          <span className="flex-shrink-0 mx-4 text-text-muted text-sm">Ou continuar com</span>
          <div className="flex-grow border-t border-border-green/50"></div>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          {['google', 'apple', 'facebook'].map(platform => (
             <button key={platform} aria-label={`Entrar com ${platform}`} className="w-14 h-14 rounded-full bg-surface-dark border border-border-green hover:border-primary hover:bg-border-green/30 transition-all flex items-center justify-center group">
               <span className="material-symbols-outlined text-white group-hover:text-primary">{platform === 'apple' ? 'apple' : (platform === 'google' ? 'google' : 'facebook')}</span>
             </button>
          ))}
        </div>

        <div className="text-center">
          <p className="text-text-muted text-sm">
            Não tem uma conta? <button onClick={() => onNavigate('register')} className="text-primary font-semibold hover:underline decoration-2 underline-offset-4 ml-1">Cadastre-se</button>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
