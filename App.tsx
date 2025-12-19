
import React, { useState, useEffect } from 'react';
import { View, Pet, User } from './types';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import AddPet from './components/AddPet';

const INITIAL_PETS: Pet[] = [
  {
    id: '1',
    name: 'Bella',
    type: 'Cão',
    breed: 'Golden Retriever',
    age: '2 anos',
    imageUrl: 'https://picsum.photos/seed/golden/400/400',
    status: 'Disponível'
  },
  {
    id: '2',
    name: 'Luna',
    type: 'Gato',
    breed: 'Siamês',
    age: '1 ano',
    imageUrl: 'https://picsum.photos/seed/siamese/400/400',
    status: 'Disponível'
  },
  {
    id: '3',
    name: 'Max',
    type: 'Cão',
    breed: 'Border Collie',
    age: '3 anos',
    imageUrl: 'https://picsum.photos/seed/border/400/400',
    status: 'Pendente'
  },
  {
    id: '4',
    name: 'Oliver',
    type: 'Gato',
    breed: 'Tabby',
    age: '5 meses',
    imageUrl: 'https://picsum.photos/seed/tabby/400/400',
    status: 'Disponível'
  }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('login');
  const [user, setUser] = useState<User | null>(null);
  const [pets, setPets] = useState<Pet[]>(INITIAL_PETS);

  const handleLogin = (email: string) => {
    setUser({
      name: 'Admin',
      email: email,
      avatar: 'https://picsum.photos/seed/admin/200/200'
    });
    setCurrentView('dashboard');
  };

  const handleRegister = (name: string, email: string) => {
    setUser({
      name,
      email,
      avatar: 'https://picsum.photos/seed/user/200/200'
    });
    setCurrentView('dashboard');
  };

  const addPet = (newPet: Omit<Pet, 'id' | 'status'>) => {
    const pet: Pet = {
      ...newPet,
      id: Math.random().toString(36).substr(2, 9),
      status: 'Disponível'
    };
    setPets([pet, ...pets]);
    setCurrentView('dashboard');
  };

  const renderView = () => {
    switch (currentView) {
      case 'login':
        return <Login onNavigate={(v) => setCurrentView(v)} onLogin={handleLogin} />;
      case 'register':
        return <Register onNavigate={(v) => setCurrentView(v)} onRegister={handleRegister} />;
      case 'dashboard':
        return (
          <Dashboard 
            user={user!} 
            pets={pets} 
            onNavigate={(v) => setCurrentView(v)} 
          />
        );
      case 'add-pet':
        return <AddPet onBack={() => setCurrentView('dashboard')} onAdd={addPet} />;
      default:
        return <Login onNavigate={(v) => setCurrentView(v)} onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderView()}
    </div>
  );
};

export default App;
