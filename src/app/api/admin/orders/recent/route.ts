import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    const recentOrders = await db.query<any[]>(`
      SELECT TOP 5
        o.orderId,
        COALESCE(o.orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(o.orderId AS VARCHAR(6)), 6))) AS orderCode,
        u.fullName,
        o.totalAmount,
        o.orderDate,
        o.orderStatus
      FROM orders o
      LEFT JOIN users u ON o.customerId = u.id
      ORDER BY o.orderDate DESC
    `);

    return NextResponse.json({ data: recentOrders });
  } catch (error) {
    console.error('Error fetching recent orders:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
