
export type View = 'login' | 'register' | 'dashboard' | 'add-pet';

export interface Pet {
  id: string;
  name: string;
  type: 'Cão' | 'Gato';
  breed: string;
  age: string;
  imageUrl: string;
  status: 'Disponível' | 'Adotado' | 'Pendente';
  description?: string;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
}
