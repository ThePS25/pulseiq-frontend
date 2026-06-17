import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';
import { authApi } from '@/services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  fetchUser: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,

      setAuth: (user, token) => {
        localStorage.setItem('pulseiq_token', token);
        set({ user, token });
      },

      clearAuth: () => {
        localStorage.removeItem('pulseiq_token');
        set({ user: null, token: null });
      },

      fetchUser: async () => {
        const token = get().token || localStorage.getItem('pulseiq_token');
        if (!token) return;

        set({ isLoading: true });
        try {
          const { data } = await authApi.me();
          set({ user: data, token });
        } catch {
          get().clearAuth();
        } finally {
          set({ isLoading: false });
        }
      },

      logout: async () => {
        try {
          await authApi.logout();
        } finally {
          get().clearAuth();
        }
      },
    }),
    {
      name: 'pulseiq-auth',
      partialize: (state) => ({ token: state.token, user: state.user }),
    },
  ),
);
