import { MMKV } from 'react-native-mmkv';
import { create } from 'zustand';
const storage = new MMKV();

export const useAuthStore = create((set) => ({
  token: storage.getString('token') || null,
  setToken: (token) => {
    storage.set('token', token);
    set({ token });
  },
  logout: () => {
    storage.delete('token');
    set({ token: null });
  }
}));