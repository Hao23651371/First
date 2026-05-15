/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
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

    if (
      !Number.isNaN(start.getTime()) &&
      !Number.isNaN(end.getTime()) &&
      start <= end
    ) {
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
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const productId = searchParams.get('productId');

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

    const statusRows = await db.query<any[]>(
      `
      SELECT orderStatus AS status, COUNT(*) AS count
      FROM orders
      WHERE orderDate >= ? AND orderDate < ?
      GROUP BY orderStatus
      ORDER BY count DESC
      `,
      [start, end]
    );

    const topProductsRows = await db.query<any[]>(
      `
      SELECT TOP 20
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

    const whereParts: string[] = ['o.orderDate >= ?', 'o.orderDate < ?'];
    const whereParams: unknown[] = [start, end];

    if (status) {
      whereParts.push('o.orderStatus = ?');
      whereParams.push(status);
    }

    if (productId) {
      whereParts.push(
        'EXISTS (SELECT 1 FROM order_items oi2 WHERE oi2.orderId = o.orderId AND oi2.productId = ?)'
      );
      whereParams.push(productId);
    }

    const ordersRows = await db.query<any[]>(
      `
      SELECT TOP 2000
        COALESCE(o.orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(o.orderId AS VARCHAR(6)), 6))) AS orderCode,
        o.orderDate,
        o.orderStatus,
        o.totalAmount,
        o.paymentMethod,
        o.paymentStatus,
        o.fullName,
        o.phone,
        o.address
      FROM orders o
      WHERE ${whereParts.join(' AND ')}
      ORDER BY o.orderDate DESC
      `,
      whereParams
    );

    const workbook = XLSX.utils.book_new();

    const summary = summaryRows[0] ?? {};
    const totalOrders = Number(summary.totalOrders ?? 0);
    const cancelledOrders = Number(summary.cancelledOrders ?? 0);
    const cancellationRate =
      totalOrders === 0
        ? 0
        : Math.round((cancelledOrders / totalOrders) * 10000) / 100;

    const summarySheet = XLSX.utils.json_to_sheet([
      {
        TuNgay: start.toISOString().slice(0, 10),
        DenNgay: new Date(end.getTime() - 1).toISOString().slice(0, 10),
        TongDonHang: totalOrders,
        DonHuy: cancelledOrders,
        TiLeHuyPhanTram: cancellationRate,
        TongDoanhThuHoanThanh: Number(summary.totalRevenue ?? 0),
        BoLocTrangThai: status ?? 'Tat ca',
        BoLocSanPham: productId ?? 'Tat ca',
      },
    ]);

    const statusSheet = XLSX.utils.json_to_sheet(
      statusRows.map((row) => ({
        TrangThai: String(row.status ?? ''),
        SoLuongDon: Number(row.count ?? 0),
      }))
    );

    const topProductsSheet = XLSX.utils.json_to_sheet(
      topProductsRows.map((row) => ({
        MaSanPham: String(row.productId ?? ''),
        TenSanPham: String(row.productName ?? ''),
        DoanhThu: Number(row.revenue ?? 0),
        SoLuongBan: Number(row.quantity ?? 0),
        SoDon: Number(row.orders ?? 0),
      }))
    );

    const ordersSheet = XLSX.utils.json_to_sheet(
      ordersRows.map((row) => ({
        MaDon: String(row.orderCode ?? ''),
        NgayDat: row.orderDate ? new Date(row.orderDate).toISOString() : '',
        TrangThai: String(row.orderStatus ?? ''),
        TongTien: Number(row.totalAmount ?? 0),
        KhachHang: String(row.fullName ?? ''),
        SoDienThoai: String(row.phone ?? ''),
        DiaChi: String(row.address ?? ''),
        ThanhToan: String(row.paymentMethod ?? ''),
        TrangThaiThanhToan: String(row.paymentStatus ?? ''),
      }))
    );

    XLSX.utils.book_append_sheet(workbook, summarySheet, 'TongQuan');
    XLSX.utils.book_append_sheet(workbook, statusSheet, 'TrangThaiDon');
    XLSX.utils.book_append_sheet(workbook, topProductsSheet, 'TopSanPham');
    XLSX.utils.book_append_sheet(workbook, ordersSheet, 'DanhSachDon');

    const buffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' });
    const fileName = `bao-cao-admin-${start.toISOString().slice(0, 10)}-${new Date(end.getTime() - 1).toISOString().slice(0, 10)}.xlsx`;

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error('Error exporting reports xlsx:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
