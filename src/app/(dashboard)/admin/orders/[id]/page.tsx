import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { OrderInvoiceView } from '@/components/admin/OrderInvoiceView';
import { getOrderByIndex, getOrderByRouteKey, getOrderItemsWithProductInfo } from '@/data/hoa-don/du-lieu-hoa-don';

type OrderDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params;
  const order = getOrderByRouteKey(id) ?? getOrderByIndex(Number(id));

  if (!order) {
    return (
      <AdminShell>
        <section className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(5,76,68,0.08)]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">Chi tiết hóa đơn</p>
          <h1 className="mt-2 text-2xl font-black text-[#123f36]">Không tìm thấy hóa đơn</h1>
          <p className="mt-2 text-sm text-[#63837b]">Đơn hàng này có thể đã bị đổi mã hoặc chưa tồn tại trong dữ liệu mẫu.</p>
          <Link href="/admin/orders" className="mt-4 inline-flex rounded-full bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#227861]">
            Quay lại danh sách
          </Link>
        </section>
      </AdminShell>
    );
  }

  const orderItems = getOrderItemsWithProductInfo(order);

  return (
    <AdminShell>
      <section className="mb-4 flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">Đơn hàng</p>
          <h1 className="text-2xl font-black text-[#123f36]">Chi tiết hóa đơn</h1>
          <p className="mt-1 text-sm text-[#63837b]">Mã hóa đơn: {order.code} • Mã khách: {order.buyerSnapshot.customerCode}</p>
        </div>
        <Link href="/admin/orders" className="rounded-full border border-[#d7ebe6] px-4 py-2 text-sm font-semibold text-[#2a8f76] transition hover:bg-[#ecf6f4]">
          Quay lại danh sách
        </Link>
      </section>

      <OrderInvoiceView order={order} orderItems={orderItems} />
    </AdminShell>
  );
}