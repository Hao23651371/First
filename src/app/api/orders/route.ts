import { NextResponse } from 'next/server';
import db from '@/lib/db';

function buildOrderCode(orderId: number) {
  return `ORD${String(orderId).padStart(6, '0')}`;
}

function orderCodeExpression() {
  return `COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6)))`;
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const userId = url.searchParams.get('userId');
    const code = url.searchParams.get('code');

    if (code) {
      const orders = await db.query<any[]>(`
        SELECT TOP 1
          ${orderCodeExpression()} AS code,
          CAST(orderId AS VARCHAR(50)) AS id,
          customerId AS userId,
          orderDate AS createdAt,
          orderStatus AS status,
          totalAmount AS total,
          paymentMethod,
          paymentStatus,
          fullName,
          phone,
          address,
          note
        FROM orders
        WHERE ${orderCodeExpression()} = ? OR CAST(orderId AS VARCHAR(50)) = ?
        ORDER BY orderDate DESC
      `, [code, code]);
      const order = orders[0];
      if (!order) return NextResponse.json({ data: null }, { status: 404 });

      const items = await db.query<any[]>(`
        SELECT
          oi.orderItemId AS id,
          oi.orderId,
          oi.productId,
          oi.quantity,
          oi.unitPrice,
          oi.discount,
          oi.lineTotal,
          p.productName AS productName,
          p.imageUrl AS image
        FROM order_items oi
        LEFT JOIN products p ON p.productId = oi.productId
        WHERE oi.orderId = ?
      `, [order.id]);
      order.items = items;
      return NextResponse.json({ data: order });
    }

    if (userId) {
      const orders = await db.query<any[]>(`
        SELECT
          ${orderCodeExpression()} AS code,
          CAST(orderId AS VARCHAR(50)) AS id,
          customerId AS userId,
          orderDate AS createdAt,
          orderStatus AS status,
          totalAmount AS total,
          paymentMethod,
          paymentStatus,
          fullName,
          phone,
          address,
          note
        FROM orders
        WHERE customerId = ?
        ORDER BY orderDate DESC
      `, [userId]);
      for (const order of orders) {
        const items = await db.query<any[]>(`
          SELECT
            oi.orderItemId AS id,
            oi.orderId,
            oi.productId,
            oi.quantity,
            oi.unitPrice,
            oi.discount,
            oi.lineTotal,
            p.productName AS productName,
            p.imageUrl AS image
          FROM order_items oi
          LEFT JOIN products p ON p.productId = oi.productId
          WHERE oi.orderId = ?
        `, [order.id]);
        order.items = items;
      }
      return NextResponse.json({ data: orders });
    }

    // default: return recent orders
    const recent = await db.query<any[]>(`
      SELECT TOP 200
        ${orderCodeExpression()} AS code,
        CAST(orderId AS VARCHAR(50)) AS id,
        customerId AS userId,
        orderDate AS createdAt,
        orderStatus AS status,
        totalAmount AS total,
        paymentMethod,
        paymentStatus,
        fullName,
        phone,
        address,
        shippingMethod,
        note
      FROM orders
      ORDER BY orderDate DESC
    `);
    return NextResponse.json({ data: recent });
  } catch (error) {
    console.error('Error querying orders:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerId, fullName, phone, email, address, note, items, totalAmount, paymentMethod, paymentStatus, shippingMethod } = body;

    // Validate required fields
    if (!customerId || !fullName || !phone || !address || !items || !Array.isArray(items) || items.length === 0 || !totalAmount) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Use transaction to ensure consistency between order creation and stock reduction
    let orderId: number;
    let orderItems: any[];

    try {
      const result = await db.transaction(async (txnQuery) => {
        // Insert order
        const inserted = await txnQuery(
          `
          INSERT INTO orders (customerId, fullName, phone, address, note, shippingMethod, orderStatus, totalAmount, paymentMethod, paymentStatus)
          OUTPUT INSERTED.orderId AS orderId
          VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)
          `,
          [customerId, fullName, phone, address, note || '', shippingMethod || 'standard', totalAmount, paymentMethod || 'COD', paymentStatus || 'unpaid']
        );
        const newOrderId = inserted[0]?.orderId;

        if (!newOrderId) {
          throw new Error('Failed to create order');
        }

        const newOrderCode = buildOrderCode(Number(newOrderId));

        await txnQuery(
          `UPDATE orders SET orderCode = ? WHERE orderId = ?`,
          [newOrderCode, newOrderId]
        );

        // Insert order items and reduce stock for each
        const insertedItems: any[] = [];
        for (const item of items) {
          const { productId, productName, quantity, unitPrice, discount, lineTotal } = item;
          
          if (!productId || !quantity || !unitPrice || lineTotal === undefined) {
            continue; // Skip invalid items
          }

          // Check if product has enough stock
          const stockCheck = await txnQuery(
            `SELECT stock FROM products WHERE productId = ?`,
            [productId]
          );

          if (!stockCheck || stockCheck.length === 0) {
            throw new Error(`Product ${productId} not found`);
          }

          if (stockCheck[0].stock < quantity) {
            throw new Error(`Insufficient stock for product ${productId}. Available: ${stockCheck[0].stock}, Requested: ${quantity}`);
          }

          // Insert order item
          await txnQuery(
            `
            INSERT INTO order_items (orderId, productId, quantity, unitPrice, discount, lineTotal)
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [newOrderId, productId, quantity, unitPrice, discount || 0, lineTotal]
          );

          // Reduce stock
          await txnQuery(
            `UPDATE products SET stock = stock - ? WHERE productId = ?`,
            [quantity, productId]
          );

          insertedItems.push({
            productId,
            productName,
            quantity,
            unitPrice,
            discount: discount || 0,
            lineTotal
          });
        }

        return { orderId: newOrderId, insertedItems };
      });

      orderId = result.orderId;
      orderItems = result.insertedItems;
    } catch (error: any) {
      console.error('Transaction error:', error);
      return NextResponse.json(
        { message: error.message || 'Failed to create order due to stock or data issues' },
        { status: 400 }
      );
    }

    // Fetch the created order with items (outside transaction)
    const orders = await db.query<any[]>(
      `
      SELECT
        ${orderCodeExpression()} AS code,
        CAST(orderId AS VARCHAR(50)) AS id,
        customerId AS userId,
        orderDate AS createdAt,
        orderStatus AS status,
        totalAmount AS total,
        paymentMethod,
        paymentStatus,
        fullName,
        phone,
        address,
        note
      FROM orders
      WHERE orderId = ?
      `,
      [orderId]
    );

    const order = orders[0];

    const items_with_images = await db.query<any[]>(
      `
      SELECT
        oi.orderItemId AS id,
        oi.orderId,
        oi.productId,
        oi.quantity,
        oi.unitPrice,
        oi.discount,
        oi.lineTotal,
        p.productName AS productName,
        p.imageUrl AS image
      FROM order_items oi
      LEFT JOIN products p ON p.productId = oi.productId
      WHERE oi.orderId = ?
      `,
      [orderId]
    );

    order.items = items_with_images;

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
