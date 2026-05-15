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
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
