import { create } from 'zustand';

type StoreState = {
  cartCount: number;
  setCartCount: (count: number) => void;
};

export const useAppStore = create<StoreState>((set) => ({
  cartCount: 0,
  setCartCount: (count) => set({ cartCount: count }),
}));