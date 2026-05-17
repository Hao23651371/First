/**
 * src/lib/mockDb.ts
 * Thay thế src/lib/db.ts — đọc/ghi dữ liệu từ src/data/mockData.ts
 *
 * Khác với db.ts (dùng mssql + SQL query thô),
 * file này dùng array JavaScript thuần, không cần driver DB nào cả.
 *
 * LƯU Ý: dữ liệu chỉ tồn tại trong bộ nhớ (in-memory) trong quá trình chạy.
 * Mọi thay đổi (create/update/delete) sẽ mất khi server restart.
 * Dùng cho demo/đồ án là đủ.
 */

import {
  users as _users,
  products as _products,
  orders as _orders,
  orderItems as _orderItems,
  type User,
  type Product,
  type Order,
  type OrderItem,
} from '@/data/mockData';
import type { CartItem } from '@/data/gio-hang/du-lieu-gio-hang';

// Re-export types để các file khác dùng chung
export type { User, Product, Order, OrderItem, CartItem };

// ─── In-memory store ──────────────────────────────────────────────────────────
// Dùng global để giữ state giữa các request trong dev mode (Next.js HMR)

const g = global as typeof global & {
  _mockUsers?: User[];
  _mockProducts?: Product[];
  _mockOrders?: Order[];
  _mockOrderItems?: OrderItem[];
  _mockCart?: CartItem[];
};

const store = {
  get users() {
    return (g._mockUsers ??= structuredClone(_users));
  },
  get products() {
    return (g._mockProducts ??= structuredClone(_products));
  },
  get orders() {
    return (g._mockOrders ??= structuredClone(_orders));
  },
  get orderItems() {
    return (g._mockOrderItems ??= structuredClone(_orderItems));
  },
  get cart() {
    return (g._mockCart ??= []);
  },
};

// ─── USERS ────────────────────────────────────────────────────────────────────

export function getUsers(): User[] {
  return store.users;
}

export function getUserById(id: string): User | null {
  return store.users.find((u) => u.id === id) ?? null;
}

export function getUserByEmail(email: string): User | null {
  return store.users.find((u) => u.email === email) ?? null;
}

export function createUser(user: User): User {
  store.users.push(user);
  return user;
}

export function updateUser(id: string, updates: Partial<User>): User | null {
  const idx = store.users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  store.users[idx] = {
    ...store.users[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return store.users[idx];
}

export function deleteUser(id: string): boolean {
  const idx = store.users.findIndex((u) => u.id === id);
  if (idx === -1) return false;
  store.users.splice(idx, 1);
  return true;
}

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────

export function getProducts(): Product[] {
  return store.products;
}

export function getProductById(productId: string): Product | null {
  return store.products.find((p) => p.productId === productId) ?? null;
}

export function createProduct(product: Product): Product {
  store.products.push(product);
  return product;
}

export function updateProduct(
  productId: string,
  updates: Partial<Product>
): Product | null {
  const idx = store.products.findIndex((p) => p.productId === productId);
  if (idx === -1) return null;
  store.products[idx] = {
    ...store.products[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  return store.products[idx];
}

export function deleteProduct(productId: string): boolean {
  const idx = store.products.findIndex((p) => p.productId === productId);
  if (idx === -1) return false;
  store.products.splice(idx, 1);
  return true;
}

// ─── ORDERS ───────────────────────────────────────────────────────────────────

export function getOrders(): Order[] {
  return store.orders;
}

export function getOrderById(orderId: number): Order | null {
  return store.orders.find((o) => o.orderId === orderId) ?? null;
}

export function getOrderByCode(orderCode: string): Order | null {
  return store.orders.find((o) => o.orderCode === orderCode) ?? null;
}

export function getOrdersByCustomer(customerId: string): Order[] {
  return store.orders.filter((o) => o.customerId === customerId);
}

export function createOrder(order: Omit<Order, 'orderId'>): Order {
  const newId =
    store.orders.length > 0
      ? Math.max(...store.orders.map((o) => o.orderId)) + 1
      : 1;
  const newOrder: Order = { orderId: newId, ...order };
  store.orders.push(newOrder);
  return newOrder;
}

export function updateOrder(
  orderId: number,
  updates: Partial<Order>
): Order | null {
  const idx = store.orders.findIndex((o) => o.orderId === orderId);
  if (idx === -1) return null;
  store.orders[idx] = { ...store.orders[idx], ...updates };
  return store.orders[idx];
}

export function generateOrderCode(): string {
  const next = store.orders.length + 1;
  return `ORD${String(next).padStart(6, '0')}`;
}

// ─── ORDER ITEMS ──────────────────────────────────────────────────────────────

export function getOrderItems(): OrderItem[] {
  return store.orderItems;
}

export function getOrderItemsByOrderId(orderId: number): OrderItem[] {
  return store.orderItems.filter((i) => i.orderId === orderId);
}

export function createOrderItems(
  items: Omit<OrderItem, 'orderItemId'>[]
): OrderItem[] {
  const baseId =
    store.orderItems.length > 0
      ? Math.max(...store.orderItems.map((i) => i.orderItemId)) + 1
      : 1;
  const newItems: OrderItem[] = items.map((item, idx) => ({
    orderItemId: baseId + idx,
    ...item,
  }));
  store.orderItems.push(...newItems);
  return newItems;
}

// ─── COUPONS ──────────────────────────────────────────────────────────────────

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}

const g2 = global as typeof global & { _mockCoupons?: Coupon[] };

const defaultCoupons: Coupon[] = [
  {
    code: 'FRESH10',
    type: 'percent',
    value: 10,
    minOrder: 100000,
    maxUses: 999,
    usedCount: 0,
    expiresAt: '2027-12-31',
    isActive: true,
  },
  {
    code: 'SAVE50K',
    type: 'fixed',
    value: 50000,
    minOrder: 300000,
    maxUses: 100,
    usedCount: 12,
    expiresAt: '2027-12-31',
    isActive: true,
  },
  {
    code: 'NEWUSER',
    type: 'percent',
    value: 15,
    minOrder: 0,
    maxUses: 1,
    usedCount: 0,
    expiresAt: '2027-12-31',
    isActive: true,
  },
  {
    code: 'SUMMER20',
    type: 'percent',
    value: 20,
    minOrder: 200000,
    maxUses: 50,
    usedCount: 30,
    expiresAt: '2027-12-31',
    isActive: true,
  },
];

const couponStore = {
  get coupons() {
    return (g2._mockCoupons ??= structuredClone(defaultCoupons));
  },
};

export function getCouponByCode(code: string): Coupon | null {
  return couponStore.coupons.find((c) => c.code === code.toUpperCase()) ?? null;
}

export function validateCoupon(
  code: string,
  orderTotal: number
): { valid: boolean; coupon?: Coupon; message?: string } {
  const coupon = getCouponByCode(code);
  if (!coupon) return { valid: false, message: 'Mã giảm giá không tồn tại' };
  if (!coupon.isActive)
    return { valid: false, message: 'Mã giảm giá đã bị vô hiệu hóa' };
  if (new Date(coupon.expiresAt) < new Date())
    return { valid: false, message: 'Mã giảm giá đã hết hạn' };
  if (coupon.usedCount >= coupon.maxUses)
    return { valid: false, message: 'Mã giảm giá đã hết lượt sử dụng' };
  if (orderTotal < coupon.minOrder)
    return {
      valid: false,
      message: `Đơn hàng tối thiểu ${coupon.minOrder.toLocaleString('vi-VN')}đ để dùng mã này`,
    };
  return { valid: true, coupon };
}

export function useCoupon(code: string): boolean {
  const idx = couponStore.coupons.findIndex(
    (c) => c.code === code.toUpperCase()
  );
  if (idx === -1) return false;
  couponStore.coupons[idx].usedCount += 1;
  return true;
}

export function calculateDiscount(coupon: Coupon, subtotal: number): number {
  if (coupon.type === 'percent')
    return Math.round((subtotal * coupon.value) / 100);
  return Math.min(coupon.value, subtotal);
}

// ─── CART ─────────────────────────────────────────────────────────────────────

export function getCart(): CartItem[] {
  return store.cart;
}

// Note: Cart management is now handled by Zustand store on client-side (src/store/store.ts)
// These backend cart functions are deprecated in favor of client-side state management

// ─── REVIEWS ──────────────────────────────────────────────────────────────────

export interface Review {
  reviewId: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const g3 = global as typeof global & { _mockReviews?: Review[] };

const defaultReviews: Review[] = [
  {
    reviewId: 'R001',
    productId: 'P001',
    userId: 'U002',
    userName: 'Nguyễn Văn A',
    rating: 5,
    comment: 'Sản phẩm tươi ngon, giao hàng nhanh! Rất hài lòng.',
    createdAt: '2025-04-10T08:00:00Z',
  },
  {
    reviewId: 'R002',
    productId: 'P001',
    userId: 'U003',
    userName: 'Trần Thị B',
    rating: 4,
    comment: 'Táo ngọt, tươi. Hộp đóng gói đẹp, sẽ mua lại.',
    createdAt: '2025-04-12T10:30:00Z',
  },
  {
    reviewId: 'R003',
    productId: 'P002',
    userId: 'U002',
    userName: 'Nguyễn Văn A',
    rating: 5,
    comment: 'Cam rất ngọt, nhiều nước. Tuyệt vời!',
    createdAt: '2025-04-15T14:00:00Z',
  },
];

const reviewStore = {
  get reviews() {
    return (g3._mockReviews ??= structuredClone(defaultReviews));
  },
};

export function getReviewsByProduct(productId: string): Review[] {
  return reviewStore.reviews
    .filter((r) => r.productId === productId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getProductRatingSummary(productId: string): {
  average: number;
  count: number;
} {
  const reviews = getReviewsByProduct(productId);
  if (reviews.length === 0) return { average: 0, count: 0 };
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return { average: Math.round(avg * 10) / 10, count: reviews.length };
}

export function createReview(
  review: Omit<Review, 'reviewId' | 'createdAt'>
): Review {
  const newReview: Review = {
    reviewId: `R${Date.now()}`,
    ...review,
    createdAt: new Date().toISOString(),
  };
  reviewStore.reviews.unshift(newReview);
  return newReview;
}

export function hasUserReviewedProduct(
  userId: string,
  productId: string
): boolean {
  return reviewStore.reviews.some(
    (r) => r.userId === userId && r.productId === productId
  );
}

// ─── INVENTORY HELPERS ────────────────────────────────────────────────────────

export const LOW_STOCK_THRESHOLD = 10;

export function getLowStockProducts(): Product[] {
  return store.products.filter(
    (p) => p.isActive && p.stock <= LOW_STOCK_THRESHOLD && p.stock > 0
  );
}

export function getOutOfStockProducts(): Product[] {
  return store.products.filter((p) => p.isActive && p.stock === 0);
}

// ─── REPORT HELPERS ───────────────────────────────────────────────────────────

export function getTotalRevenue(): number {
  return store.orders
    .filter(
      (o) => o.orderStatus === 'completed' || o.orderStatus === 'confirmed'
    )
    .reduce((sum, o) => sum + o.totalAmount, 0);
}

export function getOrderCountByStatus(): Record<string, number> {
  return store.orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.orderStatus] = (acc[o.orderStatus] ?? 0) + 1;
    return acc;
  }, {});
}

export function getRevenueByDate(): { date: string; revenue: number }[] {
  const map: Record<string, number> = {};
  for (const o of store.orders) {
    if (o.orderStatus === 'completed' || o.orderStatus === 'confirmed') {
      const date = o.orderDate.slice(0, 10);
      map[date] = (map[date] ?? 0) + o.totalAmount;
    }
  }
  return Object.entries(map)
    .map(([date, revenue]) => ({ date, revenue }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
