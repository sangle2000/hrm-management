import { create } from 'zustand';
import type { User } from '../types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: {
    id: 'ADMIN_01',
    name: 'Admin PTIT',
    email: 'admin@ptit.edu.vn',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Admin+PTIT&background=2563eb&color=fff'
  } as User,
  isAuthenticated: true,
  login: (user: User) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
