import { create } from 'zustand';
import type { CartItem, CartSource } from '@/data/gio-hang/du-lieu-gio-hang';

type StoreState = {
  cartCount: number;
  cartItems: CartItem[];
  setCartCount: (count: number) => void;
  addSanPhamItem: (item: Omit<CartItem, 'source'>) => void;
  addKhuyenMaiItem: (item: Omit<CartItem, 'source'>) => void;
  clearCart: () => void;
};

export const useAppStore = create<StoreState>((set) => ({
  cartCount: 0,
  cartItems: [],
  setCartCount: (count) => set({ cartCount: count }),
  addSanPhamItem: (item) =>
    set((state) => {
      const nextItems = [...state.cartItems, { ...item, source: 'san-pham' as CartSource, quantity: item.quantity ?? 1 }];
      return {
        cartItems: nextItems,
        cartCount: nextItems.reduce((total, currentItem) => total + (currentItem.quantity ?? 1), 0),
      };
    }),
  addKhuyenMaiItem: (item) =>
    set((state) => {
      const nextItems = [...state.cartItems, { ...item, source: 'khuyen-mai' as CartSource, quantity: item.quantity ?? 1 }];
      return {
        cartItems: nextItems,
        cartCount: nextItems.reduce((total, currentItem) => total + (currentItem.quantity ?? 1), 0),
      };
    }),
  clearCart: () => set({ cartItems: [], cartCount: 0 }),
}));