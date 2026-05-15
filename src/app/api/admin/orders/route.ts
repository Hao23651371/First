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

    const totalOrdersRow = await db.query<any[]>(
      'SELECT COUNT(*) AS totalOrders FROM orders'
    );
    const totalOrders = Number(totalOrdersRow[0]?.totalOrders ?? 0);

    const completedRow = await db.query<any[]>(
      "SELECT COUNT(*) AS completedOrders FROM orders WHERE orderStatus = 'completed'"
    );
    const completedOrders = Number(completedRow[0]?.completedOrders ?? 0);

    const processingRow = await db.query<any[]>(
      "SELECT COUNT(*) AS processingOrders FROM orders WHERE orderStatus IN ('pending','confirmed','shipping')"
    );
    const processingOrders = Number(processingRow[0]?.processingOrders ?? 0);

    const revenueRow = await db.query<any[]>(
      "SELECT COALESCE(SUM(totalAmount),0) AS totalRevenue FROM orders WHERE orderStatus = 'completed'"
    );
    const totalRevenue = Number(revenueRow[0]?.totalRevenue ?? 0);

    const customerSummaries = await db.query<any[]>(`
      SELECT TOP 200
        u.id,
        u.fullName AS name,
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
      GROUP BY u.id, u.fullName, latest.latestOrderCode, latest.latestOrderDate, latest.latestOrderStatus
      ORDER BY latest.latestOrderDate DESC
    `);

    return NextResponse.json({
      data: {
        totalOrders,
        completedOrders,
        processingOrders,
        totalRevenue,
        customerSummaries,
      },
    });
  } catch (error) {
    console.error('Error fetching admin orders:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
