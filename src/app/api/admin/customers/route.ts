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

    const rows = await db.query<any[]>(`
      SELECT TOP 1000
        u.id,
        u.fullName AS name,
        u.email,
        u.address,
        u.phone,
        u.createdAt,
        COUNT(o.orderId) AS orderCount,
        COALESCE(SUM(o.totalAmount), 0) AS totalSpent,
        latest.latestOrderCode,
        latest.latestOrderDate,
        latest.latestOrderStatus
      FROM users u
      LEFT JOIN orders o ON o.customerId = u.id
      OUTER APPLY (
        SELECT TOP 1
          COALESCE(o2.orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(o2.orderId AS VARCHAR(6)), 6))) AS latestOrderCode,
          o2.orderDate AS latestOrderDate,
          o2.orderStatus AS latestOrderStatus
        FROM orders o2
        WHERE o2.customerId = u.id
        ORDER BY o2.orderDate DESC
      ) AS latest
      GROUP BY u.id, u.fullName, u.email, u.address, u.phone, u.createdAt, latest.latestOrderCode, latest.latestOrderDate, latest.latestOrderStatus
      ORDER BY u.createdAt DESC
    `);

    return NextResponse.json({ data: rows });
  } catch (error) {
    console.error('Error fetching admin customers:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
