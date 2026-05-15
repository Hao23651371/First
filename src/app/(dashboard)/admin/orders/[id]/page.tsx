/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { OrderInvoiceView } from '@/components/admin/OrderInvoiceView';
import db from '@/lib/db';

type OrderDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function OrderDetailPage({
  params,
}: OrderDetailPageProps) {
  const { id } = await params;

  // Try to find by stored orderCode first, then by numeric id for legacy rows
  const byCode = await db.query<any[]>(
    `
    SELECT TOP 1
      COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6))) AS code,
      CAST(orderId AS VARCHAR(50)) AS id,
      customerId AS userId,
      orderDate AS createdAt,
      orderStatus AS status,
      totalAmount AS total,
      paymentMethod,
      paymentStatus,
      fullName,
      phone,
      address,
      note
    FROM orders
    WHERE COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6))) = ? OR CAST(orderId AS VARCHAR(50)) = ?
    ORDER BY orderDate DESC
  `,
    [id, id]
  );
  let order = byCode[0];
  if (!order && !isNaN(Number(id))) {
    const byId = await db.query<any[]>(
      `
      SELECT TOP 1
        COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6))) AS code,
        CAST(orderId AS VARCHAR(50)) AS id,
        customerId AS userId,
        orderDate AS createdAt,
        orderStatus AS status,
        totalAmount AS total,
        paymentMethod,
        paymentStatus,
        fullName,
        phone,
        address,
        note
      FROM orders
      WHERE orderId = ?
    `,
      [Number(id)]
    );
    order = byId[0];
  }

  if (!order) {
    return (
      <AdminShell>
        <section className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(5,76,68,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">
            Chi tiết hóa đơn
          </p>
          <h1 className="mt-2 text-2xl font-black text-[#123f36]">
            Không tìm thấy hóa đơn
          </h1>
          <p className="mt-2 text-sm text-[#63837b]">
            Đơn hàng này có thể đã bị đổi mã hoặc chưa tồn tại trong cơ sở dữ
            liệu.
          </p>
          <Link
            href="/admin/orders"
            className="mt-4 inline-flex rounded-full bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#227861]"
          >
            Quay lại danh sách
          </Link>
        </section>
      </AdminShell>
    );
  }

  const items = await db.query<any[]>(
    `
    SELECT
      oi.orderItemId AS id,
      oi.orderId,
      oi.productId,
      oi.quantity,
      oi.unitPrice,
      oi.discount,
      oi.lineTotal,
      p.productName AS productName,
      p.imageUrl AS image
    FROM order_items oi
    LEFT JOIN products p ON p.productId = oi.productId
    WHERE oi.orderId = ?
  `,
    [order.id]
  );
  order.items = items;

  return (
    <AdminShell>
      <section className="mb-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">
            Đơn hàng
          </p>
          <h1 className="text-2xl font-black text-[#123f36]">
            Chi tiết hóa đơn
          </h1>
          <p className="mt-1 text-sm text-[#63837b]">
            Mã hóa đơn: {order.code} • Mã khách: {order.userId}
          </p>
        </div>
        <Link
          href="/admin/orders"
          className="rounded-full border border-[#d7ebe6] px-4 py-2 text-sm font-semibold text-[#2a8f76] transition hover:bg-[#ecf6f4]"
        >
          Quay lại danh sách
        </Link>
      </section>

      <OrderInvoiceView order={order} orderItems={order.items} />
    </AdminShell>
  );
}
