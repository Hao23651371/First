import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { OrderModel } from '@/lib/models/Order';
import { ProductModel } from '@/lib/models/Product';
import { UserModel } from '@/lib/models/User';

function parseDateRange(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const from = sp.get('from');
  const to = sp.get('to');

  if (from && to) {
    const start = new Date(from);
    const end = new Date(to);
    if (
      !Number.isNaN(start.getTime()) &&
      !Number.isNaN(end.getTime()) &&
      start <= end
    ) {
      const endExclusive = new Date(end);
      endExclusive.setDate(endExclusive.getDate() + 1);
      return { start, end: endExclusive };
    }
  }

  const now = new Date();
  return {
    start: new Date(now.getFullYear(), now.getMonth(), 1),
    end: new Date(now.getFullYear(), now.getMonth() + 1, 1),
  };
}

function toDate(d: Date | string): Date {
  return d instanceof Date ? d : new Date(d);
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

    await connectDB();

    const [allOrders, allProducts, allUsers] = await Promise.all([
      OrderModel.find({}).lean(),
      ProductModel.find({ isActive: true }).lean(),
      UserModel.find({ role: 'customer' }).lean(),
    ]);

    // Items are embedded in each order
    const allItems = allOrders.flatMap((o) => o.items ?? []);

    // Filter orders in range
    const rangeOrders = allOrders.filter((o) => {
      const d = toDate(o.orderDate);
      return d >= start && d < end;
    });

    // Summary
    const totalRevenue = rangeOrders
      .filter((o) => o.orderStatus === 'completed')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    const totalOrders = rangeOrders.length;
    const cancelledOrders = rangeOrders.filter(
      (o) => o.orderStatus === 'cancelled'
    ).length;
    const cancellationRate =
      totalOrders === 0
        ? 0
        : Math.round((cancelledOrders / totalOrders) * 10000) / 100;

    const newCustomers = allUsers.filter((u) => {
      const d = new Date(u.createdAt);
      return d >= start && d < end;
    }).length;

    const customerIdsInRange = new Set(rangeOrders.map((o) => o.customerId));
    const returningCustomers = [...customerIdsInRange].filter((cid) => {
      return allOrders.some(
        (o) => o.customerId === cid && toDate(o.orderDate) < start
      );
    }).length;

    const lowStockProducts = allProducts.filter((p) => p.stock < 50).length;

    // Revenue series by day
    const revenueByDay = new Map<string, { revenue: number; orders: number }>();
    for (const o of rangeOrders) {
      const day = toDate(o.orderDate).toISOString().slice(0, 10);
      const entry = revenueByDay.get(day) ?? { revenue: 0, orders: 0 };
      if (o.orderStatus === 'completed') entry.revenue += o.totalAmount;
      entry.orders += 1;
      revenueByDay.set(day, entry);
    }
    const revenueSeries = [...revenueByDay.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([day, { revenue, orders }]) => ({ day, revenue, orders }));

    // Status breakdown
    const statusCount = new Map<string, number>();
    for (const o of rangeOrders) {
      statusCount.set(o.orderStatus, (statusCount.get(o.orderStatus) ?? 0) + 1);
    }
    const statusBreakdown = [...statusCount.entries()]
      .sort(([, a], [, b]) => b - a)
      .map(([status, count]) => ({ status, count }));

    // Top products
    const rangeOrderIds = new Set(rangeOrders.map((o) => o.orderId));
    const rangeItems = allItems.filter((i) => rangeOrderIds.has(i.orderId));
    const productMap = new Map(
      allProducts.map((p) => [p.productId, p.productName])
    );

    const productStats = new Map<
      string,
      { revenue: number; quantity: number; orders: Set<number> }
    >();
    for (const item of rangeItems) {
      const entry = productStats.get(item.productId) ?? {
        revenue: 0,
        quantity: 0,
        orders: new Set(),
      };
      entry.revenue += item.lineTotal;
      entry.quantity += item.quantity;
      entry.orders.add(item.orderId);
      productStats.set(item.productId, entry);
    }

    const topProducts = [...productStats.entries()]
      .sort(([, a], [, b]) => b.quantity - a.quantity || b.revenue - a.revenue)
      .slice(0, 10)
      .map(([productId, stats]) => ({
        productId,
        productName: productMap.get(productId) ?? 'Không xác định',
        revenue: stats.revenue,
        quantity: stats.quantity,
        orders: stats.orders.size,
      }));

    // Inventory alerts
    const soldByProduct = new Map<string, number>();
    for (const item of rangeItems) {
      soldByProduct.set(
        item.productId,
        (soldByProduct.get(item.productId) ?? 0) + item.quantity
      );
    }

    const inventoryAlerts = allProducts
      .filter((p) => p.stock < 50 || (soldByProduct.get(p.productId) ?? 0) > 0)
      .sort((a, b) => a.stock - b.stock)
      .slice(0, 20)
      .map((p) => {
        const soldQuantity = soldByProduct.get(p.productId) ?? 0;
        const sellThroughRate =
          soldQuantity + p.stock === 0
            ? 0
            : Math.round((soldQuantity / (soldQuantity + p.stock)) * 10000) /
              100;
        return {
          productId: p.productId,
          productName: p.productName,
          stock: p.stock,
          soldQuantity,
          sellThroughRate,
        };
      });

    const fromDisplay = start.toISOString().slice(0, 10);
    const toDisplay = new Date(end.getTime() - 1).toISOString().slice(0, 10);

    return NextResponse.json({
      data: {
        range: { from: fromDisplay, to: toDisplay },
        summary: {
          totalRevenue,
          totalOrders,
          cancelledOrders,
          cancellationRate,
          newCustomers,
          returningCustomers,
          lowStockProducts,
        },
        revenueSeries,
        statusBreakdown,
        topProducts,
        inventoryAlerts,
      },
    });
  } catch (error) {
    console.error('Error fetching admin reports:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
