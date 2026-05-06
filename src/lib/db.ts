/* eslint-disable @typescript-eslint/no-explicit-any */
// Lightweight mock-backed DB adapter
// Replaces real SQL driver for local/demo usage by routing common SQL queries
// to in-memory functions exported from src/data/mockDb.ts

import * as mock from '@/data/mockDb';
function asNumber(v: any) {
  return typeof v === 'number' ? v : Number(v ?? 0);
}

export async function query<T = any>(statement: string, params?: any[]) {
  const s = String(statement ?? '').toLowerCase();

  // Aggregates
  if (
    s.includes('count(*) as totalorders') ||
    /count\(\*\) as totalorders/.test(s)
  ) {
    return [{ totalOrders: mock.getOrders().length }] as unknown as T;
  }

  if (
    s.includes('count(*) as confirmedorders') ||
    s.includes("where orderstatus = 'confirmed'")
  ) {
    const confirmed = mock
      .getOrders()
      .filter((o) => o.orderStatus === 'confirmed').length;
    return [{ confirmedOrders: confirmed }] as unknown as T;
  }

  if (
    s.includes('count(*) as pendingorders') ||
    s.includes("where orderstatus = 'pending'")
  ) {
    const pending = mock
      .getOrders()
      .filter((o) => o.orderStatus === 'pending').length;
    return [{ pendingOrders: pending }] as unknown as T;
  }

  if (
    s.includes('coalesce(sum(totalamount),0) as totalrevenue') ||
    s.includes('sum(totalamount)')
  ) {
    const total = mock
      .getOrders()
      .filter((o) => o.orderStatus === 'completed')
      .reduce((acc, o) => acc + asNumber(o.totalAmount), 0);
    return [{ totalRevenue: total }] as unknown as T;
  }

  // Orders list / detail
  if (s.includes('from orders') || s.includes('from order')) {
    const orders = mock.getOrders();

    // support queries that ask by code or id
    const paramStr = params && params[0] ? String(params[0]) : undefined;
    if (paramStr) {
      const byCode = mock.getOrderByCode(paramStr);
      if (byCode) return [mapOrder(byCode)] as unknown as T;
      if (!isNaN(Number(paramStr))) {
        const byId = mock.getOrderById(Number(paramStr));
        if (byId) return [mapOrder(byId)] as unknown as T;
      }
    }

    // default: return array mapped
    return orders.map(mapOrder) as unknown as T;
  }

  // Order items
  if (s.includes('from order_items') || s.includes('order_items')) {
    // try param orderId
    const orderIdParam = params && params[0] ? Number(params[0]) : undefined;
    if (orderIdParam) {
      return mock.getOrderItemsByOrderId(orderIdParam) as unknown as T;
    }
    return mock.getOrderItems() as unknown as T;
  }

  // Products
  if (
    s.includes('from products') ||
    s.includes('from product') ||
    (s.includes('select') && s.includes('product'))
  ) {
    const products = mock.getProducts();
    return products.map((p) => ({
      productId: p.productId,
      productName: p.productName,
      description: p.description,
      price: p.price,
      stock: p.stock,
      imageUrl: p.imageUrl,
      status: p.status,
      discountPercent: p.discountPercent,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      id: p.productId,
      name: p.productName,
      image: p.imageUrl,
    })) as unknown as T;
  }

  // Users
  if (
    s.includes('from users') ||
    (s.includes('select') && s.includes('users'))
  ) {
    const users = mock.getUsers();
    return users as unknown as T;
  }

  // Cart
  if (s.includes('from cart') || s.includes('cart')) {
    const all = mock.getCart();
    return all as unknown as T;
  }

  // Fallback: try to match common phrases
  if (s.includes('count(') && s.includes('orders')) {
    return [{ totalOrders: mock.getOrders().length }] as unknown as T;
  }

  // As a last resort, return empty array to avoid breaking UI
  return [] as unknown as T;
}

function mapOrder(o: any) {
  return {
    orderId: o.orderId,
    id: String(o.orderId),
    orderCode: o.orderCode,
    code: o.orderCode ?? `ORD${String(o.orderId).padStart(6, '0')}`,
    customerId: o.customerId,
    userId: o.customerId,
    orderDate: o.orderDate,
    createdAt: o.orderDate,
    orderStatus: o.orderStatus,
    status: o.orderStatus,
    totalAmount: o.totalAmount,
    total: o.totalAmount,
    paymentMethod: o.paymentMethod,
    paymentStatus: o.paymentStatus,
    fullName: o.fullName,
    phone: o.phone,
    address: o.address,
    note: o.note,
  };
}

// Simple transaction shim (no real transaction for mock)
export async function transaction<T>(
  callback: (
    txnQuery: (statement: string, params?: any[]) => Promise<any>
  ) => Promise<T>
): Promise<T> {
  const txnQuery = async (statement: string, params?: any[]) => {
    return query(statement, params);
  };
  return callback(txnQuery);
}

export const db = { query, transaction };
export default db;
