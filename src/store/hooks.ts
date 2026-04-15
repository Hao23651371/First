import { useAppStore } from './store';

export function useCartCount() {
  return useAppStore((state) => state.cartCount);
}