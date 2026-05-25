import type { Order } from '@/types/order';
import { formatCurrency } from '@/utils/formatCurrency';

function formatDateTime(iso: string | undefined) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

type OrderInvoiceViewProps = {
  order: Order;
  orderItems: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    imageUrl: string;
  }>;
};

function getStatusLabel(status: Order['status']) {
  if (status === 'completed') return 'Hoàn thành';
  if (status === 'paid') return 'Đã thanh toán';
  if (status === 'shipping') return 'Đang giao';
  return 'Đang xử lý';
}

function getStatusClass(status: Order['status']) {
  if (status === 'completed') return 'bg-emerald-100 text-emerald-700';
  if (status === 'paid') return 'bg-sky-100 text-sky-700';
  if (status === 'shipping') return 'bg-amber-100 text-amber-700';
  return 'bg-amber-100 text-amber-700';
}

export function OrderInvoiceView({ order, orderItems }: OrderInvoiceViewProps) {
  return (
    <div className="space-y-4">
      <section className="grid gap-4 rounded-3xl bg-white p-5 shadow-[0_10px_30px_rgba(5,76,68,0.08)] md:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">
                Hóa đơn
              </p>
              <h1 className="mt-1 text-2xl font-black text-[#123f36]">
                {order.code}
              </h1>
              <p className="mt-1 text-sm text-[#63837b]">
                Thời gian mua: {formatDateTime(order.createdAt)}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(order.status)}`}
            >
              {getStatusLabel(order.status)}
            </span>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#e2f1ed] bg-[#f7fbfa] p-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#2a8f76] to-[#1f6658] text-3xl">
              {order.buyerSnapshot.avatar ?? '👤'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2a8f76]">
                {order.buyerSnapshot.customerCode}
              </p>
              <p className="text-lg font-bold text-[#1f6658]">
                {order.buyerSnapshot.name}
              </p>
              <p className="truncate text-sm text-[#63837b]">
                {order.buyerSnapshot.email}
              </p>
              <p className="text-sm text-[#63837b]">
                {order.buyerSnapshot.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#f5fafa] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">
            Tổng kết
          </p>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#63837b]">Tạm tính</span>
              <span className="font-semibold text-[#123f36]">
                {formatCurrency(order.subtotal)}đ
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#63837b]">Phí ship</span>
              <span className="font-semibold text-[#123f36]">
                {formatCurrency(order.shippingFee)}đ
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#63837b]">Giảm giá</span>
              <span className="font-semibold text-[#123f36]">
                -{formatCurrency(order.discount)}đ
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-dashed border-[#d5e9e4] pt-2 text-base">
              <span className="font-bold text-[#123f36]">Tổng cộng</span>
              <span className="text-xl font-black text-[#1f775f]">
                {formatCurrency(order.total)}đ
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-[0_10px_30px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">
              Danh sách trái cây
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#123f36]">
              Sản phẩm trong hóa đơn
            </h2>
          </div>
          <p className="text-sm text-[#63837b]">{orderItems.length} mặt hàng</p>
        </div>

        <div className="mt-4 space-y-3">
          {orderItems.map((item) => (
            <article
              key={item.productId}
              className="flex items-center gap-4 rounded-2xl border border-[#e2f1ed] p-3 transition hover:bg-[#f9fdfb]"
            >
              <img
                src={item.imageUrl}
                alt={item.productName}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-[#1f6658]">
                  {item.productName}
                </p>
                <p className="text-xs text-[#7f9d95]">
                  Mã SP: {item.productId}
                </p>
                <p className="mt-1 text-sm text-[#365f56]">
                  {item.quantity} x {formatCurrency(item.unitPrice)}đ
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#7f9d95]">Thành tiền</p>
                <p className="font-bold text-[#123f36]">
                  {formatCurrency(item.lineTotal)}đ
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
