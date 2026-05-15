/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

function buildOrderCode(orderId: number) {
  return `ORD${String(orderId).padStart(6, '0')}`;
}

function orderCodeExpression() {
  return `COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6)))`;
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const code = url.searchParams.get('code');
    const id = url.searchParams.get('id');
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    if (code || id) {
      const lookupValue = code ?? id ?? '';
      const orders = await db.query<any[]>(
        `
        SELECT TOP 1
          ${orderCodeExpression()} AS code,
          orderId AS orderIdNumeric,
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
      `,
        [lookupValue, lookupValue]
      );
      const order = orders[0];
      if (!order) return NextResponse.json({ data: null }, { status: 404 });

      if (
        currentUser.role !== 'admin' &&
        String(order.userId) !== String(currentUser.id)
      ) {
        return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
      }

      const items = await db.query<any[]>(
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
        [Number(order.orderIdNumeric ?? order.id)]
      );
      order.items = items;
      return NextResponse.json({ data: order });
    }

    const orders = await db.query<any[]>(
      `
      SELECT
        ${orderCodeExpression()} AS code,
        orderId AS orderIdNumeric,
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
    `,
      [currentUser.id]
    );

    for (const order of orders) {
      const items = await db.query<any[]>(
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
        [Number(order.orderIdNumeric ?? order.id)]
      );
      order.items = items;
    }
    return NextResponse.json({ data: orders });
  } catch (error) {
    console.error('Error querying orders:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    const body = await req.json();
    const {
      fullName,
      phone,
      address,
      note,
      items,
      paymentMethod,
      paymentStatus,
      shippingMethod,
    } = body;

    if (
      !fullName ||
      !phone ||
      !address ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    let orderId: number;

    try {
      const result = await db.transaction(async (txnQuery) => {
        const normalizedItems: Array<{
          productId: string;
          productName: string;
          quantity: number;
          unitPrice: number;
          discount: number;
          lineTotal: number;
        }> = [];

        let totalAmount = 0;

        for (const item of items) {
          const productId = String(item.productId ?? '').trim();
          const quantity = Number(item.quantity ?? 0);

          if (!productId || !Number.isFinite(quantity) || quantity <= 0) {
            continue;
          }

          const productRows = await txnQuery(
            `SELECT TOP 1 productId, productName, price, stock, discountPercent FROM products WHERE productId = ?`,
            [productId]
          );

          if (!productRows.length) {
            throw new Error(`Product ${productId} not found`);
          }

          const product = productRows[0];
          const stock = Number(product.stock ?? 0);
          const basePrice = Number(product.price ?? 0);
          const discount = Number(product.discountPercent ?? 0);

          if (stock < quantity) {
            throw new Error(
              `Insufficient stock for product ${productId}. Available: ${stock}, Requested: ${quantity}`
            );
          }

          const discountedUnitPrice = Math.max(
            Math.round((basePrice * (100 - discount)) / 100),
            0
          );
          const lineTotal = discountedUnitPrice * quantity;

          totalAmount += lineTotal;

          normalizedItems.push({
            productId,
            productName: String(product.productName ?? ''),
            quantity,
            unitPrice: basePrice,
            discount,
            lineTotal,
          });
        }

        if (normalizedItems.length === 0) {
          throw new Error('Order items are invalid');
        }

        const inserted = await txnQuery(
          `
          INSERT INTO orders (customerId, fullName, phone, address, note, shippingMethod, orderStatus, totalAmount, paymentMethod, paymentStatus)
          OUTPUT INSERTED.orderId AS orderId
          VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)
          `,
          [
            currentUser.id,
            fullName,
            phone,
            address,
            note || '',
            shippingMethod || 'standard',
            totalAmount,
            paymentMethod || 'COD',
            paymentStatus || 'unpaid',
          ]
        );
        const newOrderId = inserted[0]?.orderId;

        if (!newOrderId) {
          throw new Error('Failed to create order');
        }

        const newOrderCode = buildOrderCode(Number(newOrderId));

        await txnQuery(`UPDATE orders SET orderCode = ? WHERE orderId = ?`, [
          newOrderCode,
          newOrderId,
        ]);

        const insertedItems: any[] = [];

        for (const item of normalizedItems) {
          await txnQuery(
            `INSERT INTO order_items (orderId, productId, quantity, unitPrice, discount, lineTotal) VALUES (?, ?, ?, ?, ?, ?)`,
            [
              newOrderId,
              item.productId,
              item.quantity,
              item.unitPrice,
              item.discount,
              item.lineTotal,
            ]
          );

          await txnQuery(
            `UPDATE products SET stock = stock - ? WHERE productId = ?`,
            [item.quantity, item.productId]
          );

          insertedItems.push(item);
        }

        return { orderId: newOrderId, insertedItems, totalAmount };
      });

      orderId = result.orderId;
    } catch (error: any) {
      console.error('Transaction error:', error);
      return NextResponse.json(
        {
          message:
            error.message ||
            'Failed to create order due to stock or data issues',
        },
        { status: 400 }
      );
    }

    const orders = await db.query<any[]>(
      `
      SELECT
        ${orderCodeExpression()} AS code,
        orderId AS orderIdNumeric,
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

    const itemsWithImages = await db.query<any[]>(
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

    order.items = itemsWithImages;

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
