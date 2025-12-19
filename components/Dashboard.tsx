
import React from 'react';
import { Pet, User, View } from '../types';

interface DashboardProps {
  user: User;
  pets: Pet[];
  onNavigate: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, pets, onNavigate }) => {
  const stats = {
    total: pets.length,
    dogs: pets.filter(p => p.type === 'Cão').length,
    cats: pets.filter(p => p.type === 'Gato').length
  };

  return (
    <div className="bg-background-dark min-h-screen text-white pb-24 font-display">
      {/* Top App Bar */}
      <div className="sticky top-0 z-30 w-full bg-background-dark/90 backdrop-blur-md transition-colors duration-300">
        <div className="h-8 w-full"></div>
        <div className="flex items-center px-6 pb-4 justify-between">
          <div className="flex items-center gap-4">
            <div className="relative group cursor-pointer">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 ring-2 ring-primary/50" 
                style={{ backgroundImage: `url('${user.avatar}')` }}
              />
              <div className="absolute bottom-0 right-0 size-3 bg-primary rounded-full border-2 border-background-dark"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-text-secondary">Bom dia,</span>
              <h2 className="text-xl font-bold leading-tight tracking-tight text-white">{user.name}</h2>
            </div>
          </div>
          <button className="flex items-center justify-center size-10 rounded-full bg-surface-dark shadow-sm hover:bg-[#254030] transition-colors relative">
            <span className="material-symbols-outlined text-text-secondary">notifications</span>
            <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full"></span>
          </button>
        </div>
      </div>

      <main className="flex flex-col w-full">
        {/* Stats Carousel */}
        <div className="w-full overflow-x-auto no-scrollbar pl-6 pr-2 pb-6 pt-2">
          <div className="flex gap-4 w-max">
            {/* Total Card */}
            <div className="flex w-[140px] flex-col justify-between h-[160px] rounded-xl p-5 bg-gradient-to-br from-[#346548] to-[#1a3826] border border-[#346548] relative overflow-hidden group shadow-lg">
              <div className="absolute -right-4 -top-4 size-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
              <div className="flex items-center gap-2 z-10">
                <span className="material-symbols-outlined text-primary">pets</span>
              </div>
              <div className="z-10">
                <p className="text-white text-4xl font-bold tracking-tight">{stats.total}</p>
                <p className="text-text-secondary text-sm font-medium mt-1">Total Animais</p>
              </div>
            </div>

            {/* Dogs Card */}
            <div className="flex w-[140px] flex-col justify-between h-[160px] rounded-xl p-5 bg-gradient-to-br from-blue-600 to-indigo-800 text-white shadow-lg relative overflow-hidden group">
              <div className="absolute -right-6 -bottom-6 size-24 bg-white/20 rounded-full blur-xl"></div>
              <div className="flex items-center gap-2 z-10">
                <span className="material-symbols-outlined text-blue-200">sound_detection_dog_barking</span>
              </div>
              <div className="z-10">
                <p className="text-white text-4xl font-bold tracking-tight">{stats.dogs}</p>
                <p className="text-blue-100 text-sm font-medium mt-1">Cachorros</p>
              </div>
            </div>

            {/* Cats Card */}
            <div className="flex w-[140px] flex-col justify-between h-[160px] rounded-xl p-5 bg-gradient-to-br from-pink-500 to-rose-700 text-white shadow-lg relative overflow-hidden group">
              <div className="absolute -left-6 -top-6 size-24 bg-white/20 rounded-full blur-xl"></div>
              <div className="flex items-center gap-2 z-10">
                <span className="material-symbols-outlined text-pink-200">cruelty_free</span>
              </div>
              <div className="z-10">
                <p className="text-white text-4xl font-bold tracking-tight">{stats.cats}</p>
                <p className="text-pink-100 text-sm font-medium mt-1">Gatos</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Animal Button */}
        <div className="px-6 mb-8">
          <button 
            onClick={() => onNavigate('add-pet')}
            className="w-full flex items-center justify-center rounded-xl h-14 bg-primary hover:bg-green-400 active:scale-[0.98] transition-all text-background-dark text-base font-bold tracking-wide shadow-lg shadow-primary/20 gap-3"
          >
            <span className="material-symbols-outlined">add</span>
            <span>Adicionar Animal</span>
          </button>
        </div>

        {/* Recent Listings Section */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-6 py-2">
            <h3 className="text-white text-xl font-bold">Últimos Cadastros</h3>
            <button className="text-primary text-sm font-semibold hover:text-green-400 transition-colors">Ver todos</button>
          </div>

          <div className="px-4 flex flex-col gap-3">
            {pets.map(pet => (
              <div key={pet.id} className="group p-3 rounded-2xl bg-surface-dark hover:bg-[#254030] transition-colors border border-transparent shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div 
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-16 w-16 shadow-md" 
                        style={{ backgroundImage: `url('${pet.imageUrl}')` }}
                      />
                      <span className={`absolute -bottom-1 -right-1 border-2 border-surface-dark w-4 h-4 rounded-full ${pet.status === 'Disponível' ? 'bg-green-500' : (pet.status === 'Pendente' ? 'bg-yellow-500' : 'bg-red-500')}`}></span>
                    </div>
                    <div className="flex flex-col justify-center gap-1">
                      <p className="text-white text-lg font-bold leading-none">{pet.name}</p>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${pet.type === 'Cão' ? 'bg-blue-900/30 text-blue-300' : 'bg-pink-900/30 text-pink-300'}`}>
                          {pet.type}
                        </span>
                        <p className="text-text-secondary text-sm font-medium leading-normal">{pet.breed} • {pet.age}</p>
                      </div>
                    </div>
                  </div>
                  <button className="size-10 rounded-full flex items-center justify-center bg-background-dark text-text-secondary group-hover:bg-primary group-hover:text-background-dark transition-colors">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="h-24"></div>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 w-full z-40 px-4 pb-6 pt-2">
        <div className="w-full bg-surface-dark/90 backdrop-blur-lg rounded-[2rem] border border-white/5 shadow-2xl h-[72px] flex items-center justify-between px-2">
          {[
            { id: 'grid_view', label: 'Início', active: true },
            { id: 'search', label: 'Buscar' },
            { id: 'favorite', label: 'Favoritos' },
            { id: 'person', label: 'Perfil' }
          ].map((item) => (
            <button key={item.id} className="flex flex-1 flex-col items-center justify-center gap-1 h-full w-full group">
              <div className={`p-1.5 rounded-full transition-colors ${item.active ? 'bg-primary/10' : 'bg-transparent group-hover:bg-white/5'}`}>
                <span className={`material-symbols-outlined ${item.active ? 'text-primary filled font-bold' : 'text-gray-400 group-hover:text-gray-200'}`}>
                  {item.id}
                </span>
              </div>
              <span className={`text-[10px] ${item.active ? 'font-bold text-primary' : 'font-medium text-gray-400 group-hover:text-gray-200'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Dashboard;
