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
  cart as _cart,
  type User,
  type Product,
  type Order,
  type OrderItem,
  type CartItem,
} from '@/data/mockData';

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
    return (g._mockCart ??= structuredClone(_cart));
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

// ─── CART ─────────────────────────────────────────────────────────────────────

export function getCart(): CartItem[] {
  return store.cart;
}

export function getCartByCustomer(customerId: string): CartItem[] {
  return store.cart.filter((c) => c.customerId === customerId);
}

export function addToCart(item: Omit<CartItem, 'cartId'>): CartItem {
  const idx = store.cart.findIndex(
    (c) => c.customerId === item.customerId && c.productId === item.productId
  );
  if (idx !== -1) {
    store.cart[idx].quantity += item.quantity;
    return store.cart[idx];
  }
  const newId =
    store.cart.length > 0
      ? Math.max(...store.cart.map((c) => c.cartId)) + 1
      : 1;
  const newItem: CartItem = { cartId: newId, ...item };
  store.cart.push(newItem);
  return newItem;
}

export function updateCartItem(
  cartId: number,
  quantity: number
): CartItem | null {
  const idx = store.cart.findIndex((c) => c.cartId === cartId);
  if (idx === -1) return null;
  store.cart[idx].quantity = quantity;
  return store.cart[idx];
}

export function removeFromCart(cartId: number): boolean {
  const idx = store.cart.findIndex((c) => c.cartId === cartId);
  if (idx === -1) return false;
  store.cart.splice(idx, 1);
  return true;
}

export function clearCartByCustomer(customerId: string): void {
  const filtered = store.cart.filter((c) => c.customerId !== customerId);
  store.cart.length = 0;
  store.cart.push(...filtered);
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
