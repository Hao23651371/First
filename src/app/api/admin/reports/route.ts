import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

type DateRange = {
  start: Date;
  end: Date;
};

function parseDateRange(request: NextRequest): DateRange {
  const searchParams = request.nextUrl.searchParams;
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  if (from && to) {
    const start = new Date(from);
    const end = new Date(to);

    if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && start <= end) {
      end.setDate(end.getDate() + 1);
      return { start, end };
    }
  }

  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return { start, end };
}

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(request);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const { start, end } = parseDateRange(request);

    const summaryRows = await db.query<any[]>(
      `
      SELECT
        COALESCE(SUM(CASE WHEN orderStatus = 'completed' THEN totalAmount ELSE 0 END), 0) AS totalRevenue,
        COUNT(*) AS totalOrders,
        SUM(CASE WHEN orderStatus = 'cancelled' THEN 1 ELSE 0 END) AS cancelledOrders
      FROM orders
      WHERE orderDate >= ? AND orderDate < ?
      `,
      [start, end]
    );

    const customerRows = await db.query<any[]>(
      `
      SELECT
        SUM(CASE WHEN createdAt >= ? AND createdAt < ? THEN 1 ELSE 0 END) AS newCustomers,
        0 AS placeholder
      FROM users
      `,
      [start, end]
    );

    const returningRows = await db.query<any[]>(
      `
      SELECT COUNT(DISTINCT o.customerId) AS returningCustomers
      FROM orders o
      WHERE o.orderDate >= ? AND o.orderDate < ?
        AND EXISTS (
          SELECT 1
          FROM orders o2
          WHERE o2.customerId = o.customerId
            AND o2.orderId <> o.orderId
        )
      `,
      [start, end]
    );

    const lowStockRows = await db.query<any[]>(
      `
      SELECT COUNT(*) AS lowStockProducts
      FROM products
      WHERE isActive = 1 AND stock < 50
      `
    );

    const revenueSeriesRows = await db.query<any[]>(
      `
      SELECT
        CONVERT(date, o.orderDate) AS day,
        COALESCE(SUM(CASE WHEN o.orderStatus = 'completed' THEN o.totalAmount ELSE 0 END), 0) AS revenue,
        COUNT(*) AS orders
      FROM orders o
      WHERE o.orderDate >= ? AND o.orderDate < ?
      GROUP BY CONVERT(date, o.orderDate)
      ORDER BY day ASC
      `,
      [start, end]
    );

    const statusRows = await db.query<any[]>(
      `
      SELECT
        orderStatus AS status,
        COUNT(*) AS count
      FROM orders
      WHERE orderDate >= ? AND orderDate < ?
      GROUP BY orderStatus
      ORDER BY count DESC
      `,
      [start, end]
    );

    const topProductsRows = await db.query<any[]>(
      `
      SELECT TOP 10
        p.productId,
        p.productName,
        COALESCE(SUM(oi.lineTotal), 0) AS revenue,
        COALESCE(SUM(oi.quantity), 0) AS quantity,
        COUNT(DISTINCT oi.orderId) AS orders
      FROM order_items oi
      INNER JOIN orders o ON o.orderId = oi.orderId
      LEFT JOIN products p ON p.productId = oi.productId
      WHERE o.orderDate >= ? AND o.orderDate < ?
      GROUP BY p.productId, p.productName
      ORDER BY revenue DESC, quantity DESC
      `,
      [start, end]
    );

    const inventoryRows = await db.query<any[]>(
      `
      SELECT TOP 20
        p.productId,
        p.productName,
        p.stock,
        COALESCE(SUM(CASE WHEN o.orderId IS NOT NULL THEN oi.quantity ELSE 0 END), 0) AS soldQuantity
      FROM products p
      LEFT JOIN order_items oi ON oi.productId = p.productId
      LEFT JOIN orders o ON o.orderId = oi.orderId AND o.orderDate >= ? AND o.orderDate < ?
      WHERE p.isActive = 1
      GROUP BY p.productId, p.productName, p.stock
      HAVING p.stock < 50 OR COALESCE(SUM(CASE WHEN o.orderId IS NOT NULL THEN oi.quantity ELSE 0 END), 0) > 0
      ORDER BY p.stock ASC, soldQuantity DESC
      `,
      [start, end]
    );

    const summary = summaryRows[0] ?? {};
    const customerSummary = customerRows[0] ?? {};
    const returningSummary = returningRows[0] ?? {};
    const totalOrders = Number(summary.totalOrders ?? 0);
    const cancelledOrders = Number(summary.cancelledOrders ?? 0);

    return NextResponse.json({
      data: {
        range: {
          from: start.toISOString().slice(0, 10),
          to: new Date(end.getTime() - 1).toISOString().slice(0, 10),
        },
        summary: {
          totalRevenue: Number(summary.totalRevenue ?? 0),
          totalOrders,
          cancelledOrders,
          cancellationRate: totalOrders === 0 ? 0 : Math.round((cancelledOrders / totalOrders) * 10000) / 100,
          newCustomers: Number(customerSummary.newCustomers ?? 0),
          returningCustomers: Number(returningSummary.returningCustomers ?? 0),
          lowStockProducts: Number(lowStockRows[0]?.lowStockProducts ?? 0),
        },
        revenueSeries: revenueSeriesRows.map((row) => ({
          day: String(row.day).slice(0, 10),
          revenue: Number(row.revenue ?? 0),
          orders: Number(row.orders ?? 0),
        })),
        statusBreakdown: statusRows.map((row) => ({
          status: String(row.status ?? 'unknown'),
          count: Number(row.count ?? 0),
        })),
        topProducts: topProductsRows.map((row) => ({
          productId: String(row.productId ?? ''),
          productName: String(row.productName ?? 'Khong xac dinh'),
          revenue: Number(row.revenue ?? 0),
          quantity: Number(row.quantity ?? 0),
          orders: Number(row.orders ?? 0),
        })),
        inventoryAlerts: inventoryRows.map((row) => {
          const stock = Number(row.stock ?? 0);
          const soldQuantity = Number(row.soldQuantity ?? 0);
          const sellThroughRate = soldQuantity + stock === 0 ? 0 : Math.round((soldQuantity / (soldQuantity + stock)) * 10000) / 100;

          return {
            productId: String(row.productId ?? ''),
            productName: String(row.productName ?? 'Khong xac dinh'),
            stock,
            soldQuantity,
            sellThroughRate,
          };
        }),
      },
    });
  } catch (error) {
    console.error('Error fetching admin reports:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
