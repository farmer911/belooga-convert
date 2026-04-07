import { create } from 'zustand'

interface AuthState {
  user: { email: string; token: string } | null;
  isLoading: boolean;
  login: (email: string, token: string) => void;
  logout: () => void;
  setLoading: (status: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null, // Hydrates from localStorage later
  isLoading: false,
  login: (email, token) => {
    localStorage.setItem('auth_token', token);
    set({ user: { email, token }, isLoading: false });
  },
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.setItem('is_logout', 'yes'); // Legacy parity line from login.duck.tsx
    set({ user: null });
  },
  setLoading: (status) => set({ isLoading: status })
}))
