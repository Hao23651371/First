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

  // INSERT INTO orders
  if (
    s.includes('insert') &&
    s.includes('orders') &&
    !s.includes('order_items')
  ) {
    // params: [customerId, fullName, phone, address, note, shippingMethod, totalAmount, paymentMethod, paymentStatus]
    const [
      customerId,
      fullName,
      phone,
      address,
      note,
      shippingMethod,
      totalAmount,
      paymentMethod,
      paymentStatus,
    ] = params ?? [];
    const newOrder = mock.createOrder({
      orderCode: '',
      customerId: String(customerId ?? ''),
      orderDate: new Date().toISOString(),
      orderStatus: 'pending',
      totalAmount: Number(totalAmount ?? 0),
      paymentMethod: paymentMethod != null ? String(paymentMethod) : null,
      paymentStatus: String(paymentStatus ?? 'unpaid'),
      fullName: fullName != null ? String(fullName) : null,
      phone: phone != null ? String(phone) : null,
      address: address != null ? String(address) : null,
      shippingMethod: shippingMethod != null ? String(shippingMethod) : null,
      note: note != null ? String(note) : null,
    });
    return [{ orderId: newOrder.orderId }] as unknown as T;
  }

  // INSERT INTO order_items
  if (s.includes('insert') && s.includes('order_items')) {
    // params: [orderId, productId, quantity, unitPrice, discount, lineTotal]
    if (params && params.length >= 6) {
      const [orderId, productId, quantity, unitPrice, discount, lineTotal] =
        params;
      mock.createOrderItems([
        {
          orderId: Number(orderId),
          productId: String(productId),
          quantity: Number(quantity),
          unitPrice: Number(unitPrice),
          discount: Number(discount),
          lineTotal: Number(lineTotal),
        },
      ]);
    }
    return [] as unknown as T;
  }

  // UPDATE orders
  if (
    s.includes('update') &&
    s.includes('orders') &&
    !s.includes('order_items')
  ) {
    if (params && params.length > 0) {
      // UPDATE orders SET orderCode = ? WHERE orderId = ?
      if (
        s.includes('ordercode') &&
        !s.includes('orderstatus') &&
        !s.includes('paymentstatus')
      ) {
        mock.updateOrder(Number(params[1]), { orderCode: String(params[0]) });
        return [] as unknown as T;
      }
      // UPDATE orders SET orderStatus = 'cancelled' WHERE orderId = ?
      if (s.includes("'cancelled'")) {
        mock.updateOrder(Number(params[0]), { orderStatus: 'cancelled' });
        return [] as unknown as T;
      }
      // Dynamic PATCH: params = [...fieldValues, id, id]
      const idVal = String(params[params.length - 1]);
      const numId = Number(idVal);
      let order = !isNaN(numId) && numId > 0 ? mock.getOrderById(numId) : null;
      if (!order) order = mock.getOrderByCode(idVal) ?? null;
      if (!order) {
        const idVal2 = String(params[params.length - 2] ?? '');
        order = mock.getOrderByCode(idVal2) ?? null;
      }
      if (order) {
        const setClause = s
          .split('where')[0]
          .replace(/update\s+orders\s+set\s+/, '')
          .trim();
        const setParts = setClause
          .split(',')
          .map((p: string) => p.trim())
          .filter(Boolean);
        const valueParams = params.slice(0, setParts.length);
        const updates: Record<string, any> = {};
        setParts.forEach((part: string, i: number) => {
          const v = valueParams[i];
          if (v === undefined) return;
          if (part.startsWith('orderstatus')) updates.orderStatus = String(v);
          else if (part.startsWith('paymentstatus'))
            updates.paymentStatus = String(v);
          else if (part.startsWith('note')) updates.note = String(v);
        });
        if (Object.keys(updates).length > 0)
          mock.updateOrder(order.orderId, updates);
      }
    }
    return [] as unknown as T;
  }

  // Orders list / detail (SELECT)
  if (s.includes('from orders') || s.includes('from order')) {
    const orders = mock.getOrders();

    // Filter by customerId when WHERE customerId = ?
    if (params && params[0] && s.includes('where customerid')) {
      const customerId = String(params[0]);
      return orders
        .filter((o) => o.customerId === customerId)
        .map(mapOrder) as unknown as T;
    }

    // Lookup by orderCode or orderId (for detail / cancel / PATCH)
    const paramStr = params && params[0] ? String(params[0]) : undefined;
    if (paramStr) {
      const byCode = mock.getOrderByCode(paramStr);
      if (byCode) return [mapOrder(byCode)] as unknown as T;
      if (!isNaN(Number(paramStr))) {
        const byId = mock.getOrderById(Number(paramStr));
        if (byId) return [mapOrder(byId)] as unknown as T;
      }
      // Try second param for OR clause (e.g. WHERE code = ? OR id = ?)
      if (params && params[1]) {
        const paramStr2 = String(params[1]);
        const byCode2 = mock.getOrderByCode(paramStr2);
        if (byCode2) return [mapOrder(byCode2)] as unknown as T;
        if (!isNaN(Number(paramStr2))) {
          const byId2 = mock.getOrderById(Number(paramStr2));
          if (byId2) return [mapOrder(byId2)] as unknown as T;
        }
      }
    }

    return orders.map(mapOrder) as unknown as T;
  }

  // Order items (SELECT) — enrich with product info when JOIN is present
  if (s.includes('from order_items') || s.includes('order_items')) {
    const orderIdParam = params && params[0] ? Number(params[0]) : undefined;
    const items = orderIdParam
      ? mock.getOrderItemsByOrderId(orderIdParam)
      : mock.getOrderItems();

    if (s.includes('join') && s.includes('products')) {
      return items.map((item) => {
        const product = mock.getProductById(item.productId);
        return {
          id: item.orderItemId,
          orderItemId: item.orderItemId,
          orderId: item.orderId,
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          discount: item.discount,
          lineTotal: item.lineTotal,
          productName: product?.productName ?? '',
          image: product?.imageUrl ?? null,
        };
      }) as unknown as T;
    }

    return items as unknown as T;
  }

  // INSERT INTO products
  if (s.includes('insert') && s.includes('product')) {
    if (params && params.length >= 10) {
      const [
        productId,
        productName,
        description,
        price,
        stock,
        origin,
        weight,
        imageUrl,
        status,
        discountPercent,
      ] = params;
      const validStatuses = ['Hot', 'Sale', 'New', 'normal'];
      mock.createProduct({
        productId: String(productId),
        productName: String(productName),
        description: description != null ? String(description) : null,
        price: Number(price),
        stock: Number(stock),
        origin: origin != null ? String(origin) : null,
        weight: weight != null ? String(weight) : null,
        imageUrl: imageUrl != null ? String(imageUrl) : null,
        status: (validStatuses.includes(String(status))
          ? String(status)
          : 'normal') as 'Hot' | 'Sale' | 'New' | 'normal',
        discountPercent: Number(discountPercent ?? 0),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
    return [] as unknown as T;
  }

  // UPDATE products
  if (s.includes('update') && s.includes('product')) {
    const productId = params ? String(params[params.length - 1]) : undefined;
    if (productId) {
      if (s.includes('isactive = 0')) {
        mock.updateProduct(productId, { isActive: false });
      } else if (s.includes('stock = stock')) {
        // Stock increment/decrement: UPDATE products SET stock = stock ± ? WHERE productId = ?
        // params: [amount, productId]
        const amount = Number(params?.[0] ?? 0);
        const product = mock.getProductById(productId);
        if (product) {
          const newStock = s.includes('stock -')
            ? Math.max(0, product.stock - amount)
            : product.stock + amount;
          mock.updateProduct(productId, { stock: newStock });
        }
      } else {
        // Full update: params = [productName, description, price, stock, origin, weight, imageUrl, status, discountPercent, productId]
        const [
          productName,
          description,
          price,
          stock,
          origin,
          weight,
          imageUrl,
          status,
          discountPercent,
        ] = params ?? [];
        const validStatuses = ['Hot', 'Sale', 'New', 'normal'];
        mock.updateProduct(productId, {
          ...(productName !== undefined && {
            productName: String(productName),
          }),
          description: description != null ? String(description) : null,
          ...(price !== undefined && { price: Number(price) }),
          ...(stock !== undefined && { stock: Number(stock) }),
          origin: origin != null ? String(origin) : null,
          weight: weight != null ? String(weight) : null,
          imageUrl: imageUrl != null ? String(imageUrl) : null,
          ...(status !== undefined && {
            status: (validStatuses.includes(String(status))
              ? String(status)
              : 'normal') as any,
          }),
          ...(discountPercent !== undefined && {
            discountPercent: Number(discountPercent),
          }),
        });
      }
    }
    return [] as unknown as T;
  }

  // Products (SELECT)
  if (
    s.includes('from products') ||
    s.includes('from product') ||
    (s.includes('select') && s.includes('product'))
  ) {
    let products = mock.getProducts();

    // Filter by isActive when query requests it
    if (s.includes('isactive')) {
      products = products.filter((p) => p.isActive);
    }

    // Filter by productId when WHERE productId = ? is present
    if (params && params[0] && s.includes('productid')) {
      const idParam = String(params[0]);
      products = products.filter((p) => p.productId === idParam);
    }

    return products.map((p) => ({
      productId: p.productId,
      productName: p.productName,
      description: p.description,
      price: p.price,
      stock: p.stock,
      origin: p.origin,
      weight: p.weight,
      imageUrl: p.imageUrl,
      status: p.status,
      discountPercent: p.discountPercent,
      isActive: p.isActive,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      id: p.productId,
      name: p.productName,
      image: p.imageUrl,
    })) as unknown as T;
  }

  // Admin customers query: LEFT JOIN orders + OUTER APPLY
  if (
    s.includes('from users u') &&
    s.includes('left join orders o') &&
    s.includes('group by')
  ) {
    const users = mock.getUsers();
    const allOrders = mock.getOrders();

    return users.map((u) => {
      const userOrders = allOrders.filter((o) => o.customerId === u.id);
      const latestOrder = userOrders.sort(
        (a, b) =>
          new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
      )[0];

      return {
        id: u.id,
        name: u.fullName ?? 'Unknown',
        email: u.email,
        address: u.address,
        phone: u.phone,
        createdAt: u.createdAt,
        orderCount: userOrders.length,
        totalSpent: Math.round(
          userOrders.reduce((sum, o) => sum + Number(o.totalAmount ?? 0), 0)
        ),
        latestOrderCode: latestOrder
          ? latestOrder.orderCode ?? `ORD${String(latestOrder.orderId).padStart(6, '0')}`
          : null,
        latestOrderDate: latestOrder?.orderDate ?? null,
        latestOrderStatus: latestOrder?.orderStatus ?? null,
      };
    }) as unknown as T;
  }

  // Users
  if (
    s.includes('from users') ||
    (s.includes('select') && s.includes('users'))
  ) {
    let users = mock.getUsers();
    // Apply isActive filter when query requires it
    if (s.includes('isactive')) {
      users = users.filter((u) => u.isActive);
    }
    // Apply email filter when query has WHERE email = ? with a param
    if (params && params[0] && s.includes('email')) {
      const emailParam = String(params[0]);
      users = users.filter((u) => u.email === emailParam);
    }
    return users as unknown as T;
  }

  // Cart
  if (s.includes('from cart') || s.includes('cart')) {
    const all = mock.getCart();
    return all as unknown as T;
  }

  // ─── REPORT QUERIES ──────────────────────────────────────────────────────────
  // Summary: SELECT COALESCE(SUM(...)) FROM orders WHERE orderDate >= ? AND orderDate < ?
  if (
    s.includes('select') &&
    s.includes('coalesce(sum') &&
    s.includes('from orders') &&
    s.includes('where orderdate')
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    const filtered = mock.getOrders().filter((o) => {
      const oDate = new Date(o.orderDate);
      return oDate >= startDate && oDate < endDate;
    });

    const totalRevenue = filtered
      .filter((o) => o.orderStatus === 'completed')
      .reduce((sum, o) => sum + Number(o.totalAmount ?? 0), 0);
    const totalOrders = filtered.length;
    const cancelledOrders = filtered.filter(
      (o) => o.orderStatus === 'cancelled'
    ).length;

    return [
      {
        totalRevenue: Math.round(totalRevenue),
        totalOrders,
        cancelledOrders,
      },
    ] as unknown as T;
  }

  // Customer query: SELECT SUM(CASE WHEN createdAt >= ? AND createdAt < ? THEN 1 ELSE 0 END) AS newCustomers
  if (
    s.includes('select') &&
    s.includes('createdAt >= ?') &&
    s.includes('from users')
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    const newCustomers = mock
      .getUsers()
      .filter((u) => {
        const uDate = new Date(u.createdAt);
        return uDate >= startDate && uDate < endDate;
      }).length;

    return [{ newCustomers }] as unknown as T;
  }

  // Returning customers query
  if (
    s.includes('select count(distinct') &&
    s.includes('from orders o') &&
    s.includes('exists')
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    const filtered = mock.getOrders().filter((o) => {
      const oDate = new Date(o.orderDate);
      return oDate >= startDate && oDate < endDate;
    });

    // Find customers with multiple orders in this period
    const customerOrderCounts: Record<string, number> = {};
    filtered.forEach((o) => {
      customerOrderCounts[o.customerId] =
        (customerOrderCounts[o.customerId] ?? 0) + 1;
    });

    const returningCustomers = Object.values(customerOrderCounts).filter(
      (count) => count > 1
    ).length;

    return [{ returningCustomers }] as unknown as T;
  }

  // Low stock products
  if (s.includes('count(*)') && s.includes('from products') && s.includes('stock < 50')) {
    const lowStockProducts = mock
      .getProducts()
      .filter((p) => p.isActive && p.stock < 50).length;
    return [{ lowStockProducts }] as unknown as T;
  }

  // Revenue series: GROUP BY CONVERT(date, o.orderDate)
  if (
    s.includes('select') &&
    s.includes('convert(date') &&
    s.includes('from orders o') &&
    s.includes('group by')
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    const filtered = mock.getOrders().filter((o) => {
      const oDate = new Date(o.orderDate);
      return oDate >= startDate && oDate < endDate;
    });

    const byDay: Record<string, { revenue: number; orders: number }> = {};
    filtered.forEach((o) => {
      const day = o.orderDate.slice(0, 10); // YYYY-MM-DD
      if (!byDay[day]) byDay[day] = { revenue: 0, orders: 0 };

      if (o.orderStatus === 'completed') {
        byDay[day].revenue += Number(o.totalAmount ?? 0);
      }
      byDay[day].orders += 1;
    });

    const series = Object.entries(byDay).map(([day, data]) => ({
      day,
      revenue: Math.round(data.revenue),
      orders: data.orders,
    }));

    return series.sort((a, b) => a.day.localeCompare(b.day)) as unknown as T;
  }

  // Status breakdown: GROUP BY orderStatus
  if (
    s.includes('select') &&
    s.includes('orderstatus as status') &&
    s.includes('from orders o') &&
    s.includes('group by orderstatus')
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    const filtered = mock.getOrders().filter((o) => {
      const oDate = new Date(o.orderDate);
      return oDate >= startDate && oDate < endDate;
    });

    const byStatus: Record<string, number> = {};
    filtered.forEach((o) => {
      byStatus[o.orderStatus] = (byStatus[o.orderStatus] ?? 0) + 1;
    });

    return Object.entries(byStatus)
      .map(([status, count]) => ({ status, count }))
      .sort((a, b) => b.count - a.count) as unknown as T;
  }

  // Top products: SELECT TOP 10 ... FROM order_items JOIN orders
  if (
    s.includes('select top 10') &&
    s.includes('from order_items oi') &&
    s.includes('inner join orders o')
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    const filtered = mock.getOrders().filter((o) => {
      const oDate = new Date(o.orderDate);
      return oDate >= startDate && oDate < endDate;
    });

    const filteredOrderIds = new Set(filtered.map((o) => o.orderId));
    const relevantItems = mock
      .getOrderItems()
      .filter((oi) => filteredOrderIds.has(oi.orderId));

    const byProduct: Record<
      string,
      { revenue: number; quantity: number; orders: Set<number> }
    > = {};
    relevantItems.forEach((oi) => {
      if (!byProduct[oi.productId]) {
        byProduct[oi.productId] = {
          revenue: 0,
          quantity: 0,
          orders: new Set(),
        };
      }
      byProduct[oi.productId].revenue += Number(oi.lineTotal ?? 0);
      byProduct[oi.productId].quantity += Number(oi.quantity ?? 0);
      byProduct[oi.productId].orders.add(oi.orderId);
    });

    return Object.entries(byProduct)
      .map(([productId, data]) => {
        const product = mock.getProductById(productId);
        return {
          productId,
          productName: product?.productName ?? 'Unknown',
          revenue: Math.round(data.revenue),
          quantity: data.quantity,
          orders: data.orders.size,
        };
      })
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10) as unknown as T;
  }

  // Inventory alerts: SELECT TOP 20 ... FROM products p
  if (
    s.includes('select top 20') &&
    s.includes('from products p') &&
    s.includes('left join order_items oi')
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    const filtered = mock.getOrders().filter((o) => {
      const oDate = new Date(o.orderDate);
      return oDate >= startDate && oDate < endDate;
    });

    const filteredOrderIds = new Set(filtered.map((o) => o.orderId));

    const byProduct: Record<string, number> = {};
    mock.getOrderItems().forEach((oi) => {
      if (filteredOrderIds.has(oi.orderId)) {
        byProduct[oi.productId] =
          (byProduct[oi.productId] ?? 0) + Number(oi.quantity ?? 0);
      }
    });

    const results = mock
      .getProducts()
      .filter((p) => p.isActive)
      .map((p) => ({
        productId: p.productId,
        productName: p.productName,
        stock: p.stock,
        soldQuantity: byProduct[p.productId] ?? 0,
      }))
      .filter(
        (item) => item.stock < 50 || (item.soldQuantity ?? 0) > 0
      )
      .sort(
        (a, b) => a.stock - b.stock || (b.soldQuantity ?? 0) - (a.soldQuantity ?? 0)
      )
      .slice(0, 20);

    return results as unknown as T;
  }

  // Drill orders query: SELECT ... FROM orders WHERE orderDate >= ? AND orderDate < ?
  if (
    s.includes('select') &&
    s.includes('from orders') &&
    (s.includes('where orderdate >= ?') || s.includes('where o.orderdate >= ?'))
  ) {
    const [start, end] = params ?? [];
    const startDate = start ? new Date(start) : new Date();
    const endDate = end ? new Date(end) : new Date();

    let filtered = mock.getOrders().filter((o) => {
      const oDate = new Date(o.orderDate);
      return oDate >= startDate && oDate < endDate;
    });

    // Apply status filter if present in query
    if (s.includes('and orderstatus') && params && params.length > 2) {
      const status = String(params[2]);
      filtered = filtered.filter((o) => o.orderStatus === status);
    }

    // Apply product filter if present
    if (s.includes('and') && s.includes('productid') && params) {
      const productId = params.find((p) => p && String(p).startsWith('P'));
      if (productId) {
        const orderIds = new Set(
          mock
            .getOrderItems()
            .filter((oi) => oi.productId === productId)
            .map((oi) => oi.orderId)
        );
        filtered = filtered.filter((o) => orderIds.has(o.orderId));
      }
    }

    return filtered
      .sort(
        (a, b) =>
          new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
      )
      .map(mapOrder)
      .slice(0, 12) as unknown as T;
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
