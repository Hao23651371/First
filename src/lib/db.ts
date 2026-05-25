/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * DB adapter – MongoDB/Mongoose implementation.
 * Exposes the same query() interface as the old mock adapter
 * so API routes don't need to change.
 */

import connectDB from '@/lib/mongodb';
import { UserModel } from '@/lib/models/User';
import { ProductModel } from '@/lib/models/Product';
import { OrderModel } from '@/lib/models/Order';

function asNumber(v: any) {
  return typeof v === 'number' ? v : Number(v ?? 0);
}

export async function query<T = any>(
  statement: string,
  params?: any[]
): Promise<T> {
  await connectDB();

  const s = String(statement ?? '').toLowerCase();

  // ─── AGGREGATES ───────────────────────────────────────────────────────────

  if (
    s.includes('count(*) as totalorders') ||
    /count\(\*\) as totalorders/.test(s)
  ) {
    const count = await OrderModel.countDocuments();
    return [{ totalOrders: count }] as unknown as T;
  }

  if (
    s.includes('count(*) as confirmedorders') ||
    s.includes("where orderstatus = 'confirmed'")
  ) {
    const count = await OrderModel.countDocuments({ orderStatus: 'confirmed' });
    return [{ confirmedOrders: count }] as unknown as T;
  }

  if (
    s.includes('count(*) as pendingorders') ||
    s.includes("where orderstatus = 'pending'")
  ) {
    const count = await OrderModel.countDocuments({ orderStatus: 'pending' });
    return [{ pendingOrders: count }] as unknown as T;
  }

  if (
    s.includes('coalesce(sum(totalamount),0) as totalrevenue') ||
    s.includes('sum(totalamount)')
  ) {
    const result = await OrderModel.aggregate([
      { $match: { orderStatus: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);
    return [{ totalRevenue: result[0]?.total ?? 0 }] as unknown as T;
  }

  // ─── INSERT INTO orders ───────────────────────────────────────────────────

  if (
    s.includes('insert') &&
    s.includes('orders') &&
    !s.includes('order_items')
  ) {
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

    const lastOrder = await OrderModel.findOne().sort({ orderId: -1 }).lean();
    const newOrderId = ((lastOrder as any)?.orderId ?? 0) + 1;
    const orderCode = `ORD${String(newOrderId).padStart(6, '0')}`;

    const newOrder = await OrderModel.create({
      orderId: newOrderId,
      orderCode,
      customerId: String(customerId ?? ''),
      orderDate: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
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

  // ─── INSERT INTO order_items ──────────────────────────────────────────────

  if (s.includes('insert') && s.includes('order_items')) {
    if (params && params.length >= 6) {
      const [orderId, productId, quantity, unitPrice, discount, lineTotal] =
        params;

      const order = await OrderModel.findOne({ orderId: Number(orderId) });
      if (order) {
        const lastItem =
          order.items?.reduce(
            (max: any, item: any) =>
              item.orderItemId > max ? item.orderItemId : max,
            0
          ) ?? 0;
        order.items = order.items ?? [];
        (order.items as any[]).push({
          orderItemId: lastItem + 1,
          orderId: Number(orderId),
          productId: String(productId),
          quantity: Number(quantity),
          unitPrice: Number(unitPrice),
          discount: Number(discount),
          lineTotal: Number(lineTotal),
        });
        await order.save();
      }
    }
    return [] as unknown as T;
  }

  // ─── UPDATE orders ────────────────────────────────────────────────────────

  if (
    s.includes('update') &&
    s.includes('orders') &&
    !s.includes('order_items')
  ) {
    if (params && params.length > 0) {
      if (
        s.includes('ordercode') &&
        !s.includes('orderstatus') &&
        !s.includes('paymentstatus')
      ) {
        await OrderModel.updateOne(
          { orderId: Number(params[1]) },
          { orderCode: String(params[0]) }
        );
        return [] as unknown as T;
      }
      if (s.includes("'cancelled'")) {
        await OrderModel.updateOne(
          { orderId: Number(params[0]) },
          { orderStatus: 'cancelled' }
        );
        return [] as unknown as T;
      }
      const idVal = String(params[params.length - 1]);
      const numId = Number(idVal);
      const filter =
        !isNaN(numId) && numId > 0 ? { orderId: numId } : { orderCode: idVal };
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
        await OrderModel.updateOne(filter, updates);
    }
    return [] as unknown as T;
  }

  // ─── SELECT orders ────────────────────────────────────────────────────────

  if (s.includes('from orders') || s.includes('from order')) {
    const paramStr = params && params[0] ? String(params[0]) : undefined;

    if (paramStr && s.includes('where customerid')) {
      const docs = await OrderModel.find({ customerId: paramStr }).lean();
      return docs.map(mapOrder) as unknown as T;
    }

    if (paramStr) {
      const byCode = await OrderModel.findOne({ orderCode: paramStr }).lean();
      if (byCode) return [mapOrder(byCode)] as unknown as T;
      const numId = Number(paramStr);
      if (!isNaN(numId)) {
        const byId = await OrderModel.findOne({ orderId: numId }).lean();
        if (byId) return [mapOrder(byId)] as unknown as T;
      }
    }

    const docs = await OrderModel.find().sort({ orderDate: -1 }).lean();
    return docs.map(mapOrder) as unknown as T;
  }

  // ─── SELECT order_items ───────────────────────────────────────────────────

  if (s.includes('from order_items') || s.includes('order_items')) {
    const orderIdParam = params && params[0] ? Number(params[0]) : undefined;
    let orders: any[];

    if (orderIdParam) {
      const order = await OrderModel.findOne({ orderId: orderIdParam }).lean();
      orders = order ? [order] : [];
    } else {
      orders = await OrderModel.find().lean();
    }

    const items: any[] = [];
    for (const order of orders) {
      for (const item of (order as any).items ?? []) {
        if (s.includes('join') && s.includes('products')) {
          const product = (await ProductModel.findOne({
            productId: item.productId,
          }).lean()) as any;
          items.push({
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
          });
        } else {
          items.push(item);
        }
      }
    }
    return items as unknown as T;
  }

  // ─── INSERT INTO products ─────────────────────────────────────────────────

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
      await ProductModel.create({
        productId: String(productId),
        productName: String(productName),
        description: description != null ? String(description) : null,
        price: Number(price),
        stock: Number(stock),
        origin: origin != null ? String(origin) : null,
        weight: weight != null ? String(weight) : null,
        imageUrl: imageUrl != null ? String(imageUrl) : null,
        status: validStatuses.includes(String(status))
          ? String(status)
          : 'normal',
        discountPercent: Number(discountPercent ?? 0),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
    return [] as unknown as T;
  }

  // ─── UPDATE products ──────────────────────────────────────────────────────

  if (s.includes('update') && s.includes('product')) {
    const productId = params ? String(params[params.length - 1]) : undefined;
    if (productId) {
      if (s.includes('isactive = 0')) {
        await ProductModel.updateOne({ productId }, { isActive: false });
      } else if (s.includes('stock = stock')) {
        const amount = Number(params?.[0] ?? 0);
        const product = (await ProductModel.findOne({
          productId,
        }).lean()) as any;
        if (product) {
          const newStock = s.includes('stock -')
            ? Math.max(0, product.stock - amount)
            : product.stock + amount;
          await ProductModel.updateOne({ productId }, { stock: newStock });
        }
      } else {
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
        const updates: Record<string, any> = {
          updatedAt: new Date().toISOString(),
        };
        if (productName !== undefined)
          updates.productName = String(productName);
        if (description !== undefined)
          updates.description =
            description != null ? String(description) : null;
        if (price !== undefined) updates.price = Number(price);
        if (stock !== undefined) updates.stock = Number(stock);
        if (origin !== undefined)
          updates.origin = origin != null ? String(origin) : null;
        if (weight !== undefined)
          updates.weight = weight != null ? String(weight) : null;
        if (imageUrl !== undefined)
          updates.imageUrl = imageUrl != null ? String(imageUrl) : null;
        if (status !== undefined)
          updates.status = validStatuses.includes(String(status))
            ? String(status)
            : 'normal';
        if (discountPercent !== undefined)
          updates.discountPercent = Number(discountPercent);
        await ProductModel.updateOne({ productId }, updates);
      }
    }
    return [] as unknown as T;
  }

  // ─── SELECT products ──────────────────────────────────────────────────────

  if (
    s.includes('from products') ||
    s.includes('from product') ||
    (s.includes('select') && s.includes('product'))
  ) {
    const filter: Record<string, any> = {};
    if (s.includes('isactive')) filter.isActive = true;
    if (params && params[0] && s.includes('productid'))
      filter.productId = String(params[0]);

    const products = await ProductModel.find(filter).lean();
    return products.map((p: any) => ({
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

  // ─── Admin customers query ────────────────────────────────────────────────

  if (
    s.includes('from users u') &&
    s.includes('left join orders o') &&
    s.includes('group by')
  ) {
    const [users, allOrders] = await Promise.all([
      UserModel.find().lean(),
      OrderModel.find().lean(),
    ]);
    return (users as any[]).map((u: any) => {
      const userOrders = (allOrders as any[]).filter(
        (o: any) => o.customerId === u.id
      );
      const latestOrder = [...userOrders].sort(
        (a: any, b: any) =>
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
          userOrders.reduce(
            (sum: number, o: any) => sum + Number(o.totalAmount ?? 0),
            0
          )
        ),
        latestOrderCode: latestOrder
          ? (latestOrder.orderCode ??
            `ORD${String(latestOrder.orderId).padStart(6, '0')}`)
          : null,
        latestOrderDate: latestOrder?.orderDate ?? null,
        latestOrderStatus: latestOrder?.orderStatus ?? null,
      };
    }) as unknown as T;
  }

  // ─── SELECT users ─────────────────────────────────────────────────────────

  if (
    s.includes('from users') ||
    (s.includes('select') && s.includes('users'))
  ) {
    const filter: Record<string, any> = {};
    if (s.includes('isactive')) filter.isActive = true;
    if (params && params[0] && s.includes('email'))
      filter.email = String(params[0]);
    const users = await UserModel.find(filter).lean();
    return users as unknown as T;
  }

  // ─── REPORT: revenue summary ──────────────────────────────────────────────

  if (
    s.includes('select') &&
    s.includes('coalesce(sum') &&
    s.includes('from orders') &&
    s.includes('where orderdate')
  ) {
    const [start, end] = params ?? [];
    const filtered = await OrderModel.find({
      orderDate: { $gte: start, $lt: end },
    }).lean();

    const totalRevenue = (filtered as any[])
      .filter((o: any) => o.orderStatus === 'completed')
      .reduce((sum: number, o: any) => sum + Number(o.totalAmount ?? 0), 0);

    return [
      {
        totalRevenue: Math.round(totalRevenue),
        totalOrders: filtered.length,
        cancelledOrders: (filtered as any[]).filter(
          (o: any) => o.orderStatus === 'cancelled'
        ).length,
      },
    ] as unknown as T;
  }

  // ─── REPORT: revenue series by day ───────────────────────────────────────

  if (
    s.includes('convert(date') &&
    s.includes('from orders o') &&
    s.includes('group by')
  ) {
    const [start, end] = params ?? [];
    const filtered = await OrderModel.find({
      orderDate: { $gte: start, $lt: end },
    }).lean();
    const byDay: Record<string, { revenue: number; orders: number }> = {};
    (filtered as any[]).forEach((o: any) => {
      const day = (
        o.orderDate instanceof Date ? o.orderDate : new Date(o.orderDate)
      )
        .toISOString()
        .slice(0, 10);
      if (!byDay[day]) byDay[day] = { revenue: 0, orders: 0 };
      if (o.orderStatus === 'completed')
        byDay[day].revenue += Number(o.totalAmount ?? 0);
      byDay[day].orders += 1;
    });
    return Object.entries(byDay)
      .map(([day, data]) => ({
        day,
        revenue: Math.round(data.revenue),
        orders: data.orders,
      }))
      .sort((a, b) => a.day.localeCompare(b.day)) as unknown as T;
  }

  // ─── REPORT: low stock count ──────────────────────────────────────────────

  if (
    s.includes('count(*)') &&
    s.includes('from products') &&
    s.includes('stock < 50')
  ) {
    const count = await ProductModel.countDocuments({
      isActive: true,
      stock: { $lt: 50 },
    });
    return [{ lowStockProducts: count }] as unknown as T;
  }

  // ─── REPORT: orders drill-down ────────────────────────────────────────────

  if (
    s.includes('select') &&
    s.includes('from orders') &&
    (s.includes('where orderdate >= ?') || s.includes('where o.orderdate >= ?'))
  ) {
    const [start, end] = params ?? [];
    const filter: Record<string, any> = {
      orderDate: { $gte: start, $lt: end },
    };
    if (s.includes('and orderstatus') && params && params.length > 2)
      filter.orderStatus = String(params[2]);
    const docs = await OrderModel.find(filter)
      .sort({ orderDate: -1 })
      .limit(12)
      .lean();
    return docs.map(mapOrder) as unknown as T;
  }

  // ─── Fallback ─────────────────────────────────────────────────────────────

  if (s.includes('count(') && s.includes('orders')) {
    const count = await OrderModel.countDocuments();
    return [{ totalOrders: count }] as unknown as T;
  }

  return [] as unknown as T;
}

function toISOStr(d: any): string {
  if (!d) return '';
  return d instanceof Date ? d.toISOString() : String(d);
}

function mapOrder(o: any) {
  return {
    orderId: o.orderId,
    id: String(o.orderId),
    orderCode: o.orderCode,
    code: o.orderCode ?? `ORD${String(o.orderId).padStart(6, '0')}`,
    customerId: o.customerId,
    userId: o.customerId,
    orderDate: toISOStr(o.orderDate),
    createdAt: toISOStr(o.createdAt ?? o.orderDate),
    updatedAt: toISOStr(o.updatedAt ?? o.orderDate),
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

export async function transaction<T>(
  callback: (
    txnQuery: (statement: string, params?: any[]) => Promise<any>
  ) => Promise<T>
): Promise<T> {
  return callback(query);
}

export const db = { query, transaction };
export default db;
