/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(request);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const allOrders = await db.query<any[]>(`
      SELECT TOP 10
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

    // Mock DB không xử lý ORDER BY / TOP — sort và slice ở đây
    const recentOrders = [...allOrders]
      .sort(
        (a, b) =>
          new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
      )
      .slice(0, 10);

    return NextResponse.json({ data: recentOrders });
  } catch (error) {
    console.error('Error fetching recent orders:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
