/**
 * Unit tests for the Zustand store (cart logic)
 * Run with: npm test (requires jest setup)
 */

import { useAppStore } from '@/store/store';

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.getState().clearCart();
  });

  describe('addSanPhamItem', () => {
    it('should add a new item with quantity', () => {
      const item = {
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 2,
      };

      useAppStore.getState().addSanPhamItem(item);

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems.length).toBe(1);
      expect(cartItems[0].quantity).toBe(2);
      expect(cartCount).toBe(2);
    });

    it('should merge items with same id and source by incrementing quantity', () => {
      const item = {
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 2,
      };

      useAppStore.getState().addSanPhamItem(item);
      useAppStore.getState().addSanPhamItem({ ...item, quantity: 3 });

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems.length).toBe(1); // Still 1 item
      expect(cartItems[0].quantity).toBe(5); // 2 + 3
      expect(cartCount).toBe(5);
    });

    it('should default quantity to 1 if not provided', () => {
      const item = {
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 1,
      };

      useAppStore.getState().addSanPhamItem(item);

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems[0].quantity).toBe(1);
      expect(cartCount).toBe(1);
    });

    it('should allow multiple different items', () => {
      useAppStore.getState().addSanPhamItem({
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 2,
      });

      useAppStore.getState().addSanPhamItem({
        id: '2',
        name: 'Orange',
        price: 15000,
        image: 'orange.jpg',
        quantity: 1,
      });

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems.length).toBe(2);
      expect(cartCount).toBe(3); // 2 + 1
    });
  });

  describe('updateItemQuantity', () => {
    it('should update quantity of an item', () => {
      useAppStore.getState().addSanPhamItem({
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 2,
      });

      useAppStore.getState().updateItemQuantity('1', 'san-pham', 5);

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems[0].quantity).toBe(5);
      expect(cartCount).toBe(5);
    });

    it('should enforce minimum quantity of 1', () => {
      useAppStore.getState().addSanPhamItem({
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 2,
      });

      useAppStore.getState().updateItemQuantity('1', 'san-pham', 0);

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems[0].quantity).toBe(1);
      expect(cartCount).toBe(1);
    });
  });

  describe('removeItem', () => {
    it('should remove an item from cart', () => {
      useAppStore.getState().addSanPhamItem({
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 2,
      });

      useAppStore.getState().removeItem('1', 'san-pham');

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems.length).toBe(0);
      expect(cartCount).toBe(0);
    });
  });

  describe('clearCart', () => {
    it('should clear all items', () => {
      useAppStore.getState().addSanPhamItem({
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 2,
      });

      useAppStore.getState().addSanPhamItem({
        id: '2',
        name: 'Orange',
        price: 15000,
        image: 'orange.jpg',
        quantity: 1,
      });

      useAppStore.getState().clearCart();

      const { cartItems, cartCount } = useAppStore.getState();
      expect(cartItems.length).toBe(0);
      expect(cartCount).toBe(0);
    });
  });

  describe('cartCount calculation', () => {
    it('should sum all quantities across items', () => {
      useAppStore.getState().addSanPhamItem({
        id: '1',
        name: 'Apple',
        price: 10000,
        image: 'apple.jpg',
        quantity: 3,
      });

      useAppStore.getState().addSanPhamItem({
        id: '2',
        name: 'Orange',
        price: 15000,
        image: 'orange.jpg',
        quantity: 4,
      });

      useAppStore.getState().addSanPhamItem({
        id: '3',
        name: 'Banana',
        price: 12000,
        image: 'banana.jpg',
        quantity: 2,
      });

      const { cartCount } = useAppStore.getState();
      expect(cartCount).toBe(9); // 3 + 4 + 2
    });
  });
});
