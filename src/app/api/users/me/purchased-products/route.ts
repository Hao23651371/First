/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

export async function GET(req: Request) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(req);
    if (!currentUser) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    // Lấy tất cả đơn hàng của user hiện tại
    const orders = await db.query<any[]>(
      `SELECT
        CAST(orderId AS VARCHAR(50)) AS id,
        COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6))) AS code,
        orderStatus AS status,
        orderDate AS createdAt
      FROM orders
      WHERE customerId = ?`,
      [currentUser.id]
    );

    // Chỉ lấy đơn đã giao hoặc đang giao
    const doneOrders = orders.filter(
      (o) => o.status === 'completed' || o.status === 'shipping'
    );

    const purchasedProducts: {
      productId: string;
      productName: string;
      unitPrice: number;
      quantity: number;
      lineTotal: number;
      image: string | null;
      orderCode: string;
      orderDate: string;
      orderStatus: string;
    }[] = [];

    for (const order of doneOrders) {
      const items = await db.query<any[]>(
        `SELECT
          oi.productId,
          oi.quantity,
          oi.unitPrice,
          oi.lineTotal,
          p.productName,
          p.imageUrl AS image
        FROM order_items oi
        LEFT JOIN products p ON p.productId = oi.productId
        WHERE oi.orderId = ?`,
        [Number(order.id)]
      );

      for (const item of items) {
        const lineTotal = Number(item.lineTotal ?? 0);
        if (lineTotal <= 0) continue;

        purchasedProducts.push({
          productId: String(item.productId ?? ''),
          productName: String(item.productName ?? 'Sản phẩm'),
          unitPrice: Number(item.unitPrice ?? 0),
          quantity: Number(item.quantity ?? 1),
          lineTotal,
          image: item.image ?? null,
          orderCode: String(order.code ?? order.id ?? ''),
          orderDate: String(order.createdAt ?? ''),
          orderStatus: String(order.status ?? ''),
        });
      }
    }

    return NextResponse.json({ data: purchasedProducts });
  } catch (error) {
    console.error('Error fetching purchased products:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
