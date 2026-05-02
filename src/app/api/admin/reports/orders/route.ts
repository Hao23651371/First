import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

function parsePositiveInt(value: string | null, fallback: number): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.floor(n);
}

function parseDate(value: string | null): Date | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date;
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

    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const productId = searchParams.get('productId');
    const page = parsePositiveInt(searchParams.get('page'), 1);
    const pageSize = Math.min(parsePositiveInt(searchParams.get('pageSize'), 20), 100);

    const fromDate = parseDate(searchParams.get('from'));
    const toDate = parseDate(searchParams.get('to'));

    const whereParts: string[] = [];
    const params: unknown[] = [];

    if (fromDate) {
      whereParts.push('o.orderDate >= ?');
      params.push(fromDate);
    }

    if (toDate) {
      const toExclusive = new Date(toDate);
      toExclusive.setDate(toExclusive.getDate() + 1);
      whereParts.push('o.orderDate < ?');
      params.push(toExclusive);
    }

    if (status) {
      whereParts.push('o.orderStatus = ?');
      params.push(status);
    }

    if (productId) {
      whereParts.push('EXISTS (SELECT 1 FROM order_items oi2 WHERE oi2.orderId = o.orderId AND oi2.productId = ?)');
      params.push(productId);
    }

    const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join(' AND ')}` : '';

    const countRows = await db.query<any[]>(
      `
      SELECT COUNT(*) AS total
      FROM orders o
      ${whereClause}
      `,
      params
    );

    const total = Number(countRows[0]?.total ?? 0);
    const offset = (page - 1) * pageSize;

    const listParams = [...params, offset, pageSize];
    const rows = await db.query<any[]>(
      `
      SELECT
        CAST(o.orderId AS VARCHAR(50)) AS id,
        COALESCE(o.orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(o.orderId AS VARCHAR(6)), 6))) AS code,
        o.orderDate,
        o.orderStatus,
        o.totalAmount,
        o.paymentMethod,
        o.paymentStatus,
        o.customerId,
        o.fullName,
        o.phone,
        o.address
      FROM orders o
      ${whereClause}
      ORDER BY o.orderDate DESC
      OFFSET ? ROWS FETCH NEXT ? ROWS ONLY
      `,
      listParams
    );

    return NextResponse.json({
      data: rows.map((row) => ({
        id: String(row.id),
        code: String(row.code),
        orderDate: row.orderDate,
        orderStatus: String(row.orderStatus ?? ''),
        totalAmount: Number(row.totalAmount ?? 0),
        paymentMethod: String(row.paymentMethod ?? ''),
        paymentStatus: String(row.paymentStatus ?? ''),
        customerId: String(row.customerId ?? ''),
        fullName: String(row.fullName ?? ''),
        phone: String(row.phone ?? ''),
        address: String(row.address ?? ''),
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
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
