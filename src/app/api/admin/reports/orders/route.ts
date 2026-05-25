import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { OrderModel } from '@/lib/models/Order';

function parsePositiveInt(value: string | null, fallback: number): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.floor(n);
}

function toDateStr(d: Date | string): string {
  return (d instanceof Date ? d : new Date(d)).toISOString();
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

    const sp = request.nextUrl.searchParams;
    const status = sp.get('status');
    const productId = sp.get('productId');
    const page = parsePositiveInt(sp.get('page'), 1);
    const pageSize = Math.min(parsePositiveInt(sp.get('pageSize'), 20), 100);

    const fromRaw = sp.get('from');
    const toRaw = sp.get('to');
    const fromDate = fromRaw ? new Date(fromRaw) : null;
    const toDate = toRaw
      ? (() => {
          const d = new Date(toRaw);
          d.setDate(d.getDate() + 1);
          return d;
        })()
      : null;

    await connectDB();
    const allOrders = await OrderModel.find({}).lean();

    let filtered = allOrders.filter((o) => {
      const d =
        o.orderDate instanceof Date ? o.orderDate : new Date(o.orderDate);
      if (fromDate && d < fromDate) return false;
      if (toDate && d >= toDate) return false;
      if (status && o.orderStatus !== status) return false;
      if (productId) {
        const hasProduct = (o.items ?? []).some(
          (i: { productId: string }) => i.productId === productId
        );
        if (!hasProduct) return false;
      }
      return true;
    });

    filtered = filtered.sort(
      (a, b) =>
        new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
    );

    const total = filtered.length;
    const offset = (page - 1) * pageSize;
    const pageData = filtered.slice(offset, offset + pageSize);

    return NextResponse.json({
      data: pageData.map((o) => ({
        id: String(o.orderId),
        code: o.orderCode || `ORD${String(o.orderId).padStart(6, '0')}`,
        orderDate: toDateStr(o.orderDate),
        orderStatus: o.orderStatus,
        totalAmount: o.totalAmount,
        paymentMethod: o.paymentMethod ?? '',
        paymentStatus: o.paymentStatus,
        customerId: o.customerId,
        fullName: o.fullName ?? '',
        phone: o.phone ?? '',
        address: o.address ?? '',
      })),
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
      },
    });
  } catch (error) {
    console.error('Error fetching report drill-down orders:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
