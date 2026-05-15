/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

function orderCodeExpression() {
  return `COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6)))`;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(request);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const { id: customerId } = await params;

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
      [customerId]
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
    console.error('Error fetching customer orders:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
