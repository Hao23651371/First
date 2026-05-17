import { create } from 'zustand';
import type { CartItem, CartSource } from '@/data/gio-hang/du-lieu-gio-hang';

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  image: string;
  unit?: string;
  origin?: string;
  slug?: string;
}

type StoreState = {
  cartCount: number;
  cartItems: CartItem[];
  isHydrated: boolean;
  productSearchTerm: string;
  wishlistItems: WishlistItem[];
  addSanPhamItem: (item: Omit<CartItem, 'source'>) => void;
  addKhuyenMaiItem: (item: Omit<CartItem, 'source'>) => void;
  updateItemQuantity: (
    id: string,
    source: CartSource,
    quantity: number
  ) => void;
  removeItem: (id: string, source: CartSource) => void;
  clearCart: () => void;
  hydrate: () => void;
  setProductSearchTerm: (value: string) => void;
  toggleWishlist: (item: WishlistItem) => void;
  isInWishlist: (id: string) => boolean;
};

const STORAGE_KEY = 'fruit_store_cart';
const WISHLIST_KEY = 'fruit_store_wishlist';

const getStoredWishlist = (): WishlistItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(WISHLIST_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const persistWishlist = (items: WishlistItem[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
};

const calculateCartCount = (items: CartItem[]): number =>
  items.reduce((total, item) => total + (item.quantity || 1), 0);

const getStoredCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
    return [];
  } catch {
    return [];
  }
};

const persistCart = (items: CartItem[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore
  }
};

export const useAppStore = create<StoreState>((set, get) => ({
  cartCount: 0,
  cartItems: [],
  isHydrated: false,
  productSearchTerm: '',
  wishlistItems: [],

  hydrate: () => {
    const stored = getStoredCart();
    const storedWishlist = getStoredWishlist();
    set({
      cartItems: stored,
      cartCount: calculateCartCount(stored),
      wishlistItems: storedWishlist,
      isHydrated: true,
    });
  },

  toggleWishlist: (item: WishlistItem) =>
    set((state) => {
      const exists = state.wishlistItems.some((w) => w.id === item.id);
      const nextItems = exists
        ? state.wishlistItems.filter((w) => w.id !== item.id)
        : [...state.wishlistItems, item];
      persistWishlist(nextItems);
      return { wishlistItems: nextItems };
    }),

  isInWishlist: (id: string) => get().wishlistItems.some((w) => w.id === id),

  addSanPhamItem: (item) =>
    set((state) => {
      const itemWithSource = {
        ...item,
        source: 'san-pham' as CartSource,
        quantity: Math.max(1, item.quantity ?? 1),
      };
      const existingIndex = state.cartItems.findIndex(
        (existing) =>
          existing.id === itemWithSource.id &&
          existing.source === itemWithSource.source
      );

      let nextItems: CartItem[];
      if (existingIndex >= 0) {
        // Merge: increment quantity
        nextItems = [...state.cartItems];
        nextItems[existingIndex] = {
          ...nextItems[existingIndex],
          quantity: nextItems[existingIndex].quantity + itemWithSource.quantity,
        };
      } else {
        // New item
        nextItems = [...state.cartItems, itemWithSource];
      }

      const nextCount = calculateCartCount(nextItems);
      persistCart(nextItems);
      return { cartItems: nextItems, cartCount: nextCount };
    }),

  addKhuyenMaiItem: (item) =>
    set((state) => {
      const itemWithSource = {
        ...item,
        source: 'khuyen-mai' as CartSource,
        quantity: Math.max(1, item.quantity ?? 1),
      };
      const existingIndex = state.cartItems.findIndex(
        (existing) =>
          existing.id === itemWithSource.id &&
          existing.source === itemWithSource.source
      );

      let nextItems: CartItem[];
      if (existingIndex >= 0) {
        nextItems = [...state.cartItems];
        nextItems[existingIndex] = {
          ...nextItems[existingIndex],
          quantity: nextItems[existingIndex].quantity + itemWithSource.quantity,
        };
      } else {
        nextItems = [...state.cartItems, itemWithSource];
      }

      const nextCount = calculateCartCount(nextItems);
      persistCart(nextItems);
      return { cartItems: nextItems, cartCount: nextCount };
    }),

  updateItemQuantity: (id: string, source: CartSource, quantity: number) =>
    set((state) => {
      const q = Math.max(1, quantity);
      const nextItems = state.cartItems.map((item) =>
        item.id === id && item.source === source
          ? { ...item, quantity: q }
          : item
      );

      const nextCount = calculateCartCount(nextItems);
      persistCart(nextItems);
      return { cartItems: nextItems, cartCount: nextCount };
    }),

  removeItem: (id: string, source: CartSource) =>
    set((state) => {
      const nextItems = state.cartItems.filter(
        (item) => !(item.id === id && item.source === source)
      );
      const nextCount = calculateCartCount(nextItems);
      persistCart(nextItems);
      return { cartItems: nextItems, cartCount: nextCount };
    }),

  clearCart: () => {
    persistCart([]);
    set({ cartItems: [], cartCount: 0 });
  },

  setProductSearchTerm: (value: string) => {
    set({ productSearchTerm: value });
  },
}));
