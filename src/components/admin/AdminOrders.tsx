/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from 'next/link';
import db from '@/lib/db';
import { formatCurrency } from '@/utils/formatCurrency';
import OrderConfirmButton from './OrderConfirmButton';

export default async function AdminOrders() {
  // server-side aggregate queries
  const totals = await db.query<any[]>(
    'SELECT COUNT(*) AS totalOrders FROM orders'
  );
  const totalOrders = Number(totals[0]?.totalOrders ?? 0);

  const confirmedRow = await db.query<any[]>(
    "SELECT COUNT(*) AS confirmedOrders FROM orders WHERE orderStatus = 'confirmed'"
  );
  const confirmedOrders = Number(confirmedRow[0]?.confirmedOrders ?? 0);

  const pendingRow = await db.query<any[]>(
    "SELECT COUNT(*) AS pendingOrders FROM orders WHERE orderStatus = 'pending'"
  );
  const pendingOrders = Number(pendingRow[0]?.pendingOrders ?? 0);

  const revenueRow = await db.query<any[]>(
    "SELECT COALESCE(SUM(totalAmount),0) AS totalRevenue FROM orders WHERE orderStatus = 'completed'"
  );
  const totalRevenue = Number(revenueRow[0]?.totalRevenue ?? 0);

  // Fetch orders list (not customer summary)
  const ordersList = await db.query<any[]>(`
    SELECT TOP 200
      CAST(orderId AS VARCHAR(50)) AS id,
      COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6))) AS code,
      customerId,
      fullName,
      phone,
      orderDate,
      orderStatus,
      totalAmount,
      paymentMethod,
      paymentStatus,
      address
    FROM orders
    ORDER BY orderDate DESC
  `);

  const pageSize = ordersList.length;
  const successRate =
    totalOrders === 0 ? 0 : Math.round((confirmedOrders / totalOrders) * 100);

  const processedOrdersList = ordersList.map((order) => ({
    id: order.id,
    code: order.code,
    customer: order.fullName,
    phone: order.phone,
    date: order.orderDate
      ? new Date(order.orderDate).toLocaleDateString('vi-VN')
      : '-',
    amount: formatCurrency(order.totalAmount),
    status:
      order.orderStatus === 'completed'
        ? 'Đã Hoàn Thành'
        : order.orderStatus === 'confirmed'
          ? 'Đã Xác Nhận'
          : order.orderStatus === 'shipping'
            ? 'Đang Giao'
            : order.orderStatus === 'pending'
              ? 'Chờ Xác Nhận'
              : order.orderStatus,
    delivery:
      order.orderStatus === 'completed'
        ? 'Đã Giao'
        : order.orderStatus === 'shipping'
          ? 'Đang Giao'
          : order.orderStatus === 'pending'
            ? 'Chờ Giao'
            : 'Chờ Giao',
    orderStatus: order.orderStatus,
  }));

  const ordersMetrics = [
    {
      title: 'Tổng Đơn Hàng',
      value: totalOrders.toLocaleString('vi-VN'),
      trend: `tất cả đơn hàng`,
      statusClass: 'text-blue-600 bg-blue-50',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M4 6h16" />
          <path d="M6 10h12" />
          <path d="M8 14h8" />
          <path d="M10 18h4" />
        </svg>
      ),
    },
    {
      title: 'Chờ Xác Nhận',
      value: pendingOrders.toLocaleString('vi-VN'),
      trend: `${pendingOrders} đơn cần xác nhận`,
      statusClass: 'text-amber-600 bg-amber-50',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
    },
    {
      title: 'Đã Xác Nhận',
      value: confirmedOrders.toLocaleString('vi-VN'),
      trend: `${successRate}% đơn đã xác nhận`,
      statusClass: 'text-emerald-600 bg-emerald-50',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M20 6L9 17l-5-5" />
        </svg>
      ),
    },
    {
      title: 'Tổng Doanh Thu',
      value: formatCurrency(totalRevenue),
      trend: `từ các đơn hoàn thành`,
      statusClass: 'text-emerald-600 bg-emerald-50',
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M12 3v18" />
          <path d="M17 8H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7" />
        </svg>
      ),
    },
  ] as const;

  function getStatusColor(status: string): string {
    if (status === 'Đã Hoàn Thành') return 'bg-emerald-100 text-emerald-700';
    if (status === 'Đã Xác Nhận') return 'bg-green-100 text-green-700';
    if (status === 'Chờ Xác Nhận') return 'bg-amber-100 text-amber-700';
    if (status === 'Đang Giao') return 'bg-blue-100 text-blue-700';
    return 'bg-gray-100 text-gray-700';
  }

  function getDeliveryColor(delivery: string): string {
    if (delivery === 'Đã Giao') return 'bg-emerald-100 text-emerald-700';
    if (delivery === 'Đang Giao') return 'bg-amber-100 text-amber-700';
    if (delivery === 'Chờ Giao') return 'bg-sky-100 text-sky-700';
    return 'bg-rose-100 text-rose-700';
  }

  return (
    <>
      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#123f36]">
              Quản lý Đơn hàng
            </h1>
            <p className="text-sm text-[#63837b]">
              Theo dõi và quản lý tất cả các đơn hàng trong hệ thống.
            </p>
          </div>
          <button
            type="button"
            className="rounded-xl bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#227861]"
          >
            + Tạo đơn hàng mới
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ordersMetrics.map((card) => (
          <article
            key={card.title}
            className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ecf6f4] text-[#2d6b60]">
                {card.icon}
              </span>
              <span
                className={`rounded-full px-2 py-1 text-xs font-semibold ${card.statusClass}`}
              >
                {card.trend}
              </span>
            </div>
            <p className="text-sm text-[#5e7e76]">{card.title}</p>
            <p className="mt-1 text-xl font-bold text-[#123f36]">
              {card.value}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1f6053]">
            Danh sách đơn hàng
          </h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Tìm mã đơn hàng..."
              className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm"
            />
            <button
              type="button"
              className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm text-[#3a665d]"
            >
              Lọc
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Mã Đơn</th>
                <th className="px-2 py-3">Khách Hàng</th>
                <th className="px-2 py-3">SĐT</th>
                <th className="px-2 py-3">Ngày Đặt</th>
                <th className="px-2 py-3">Tổng Tiền</th>
                <th className="px-2 py-3">Trạng Thái</th>
                <th className="px-2 py-3">Giao Hàng</th>
                <th className="px-2 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {processedOrdersList.map((order) => (
                <tr key={order.id} className="border-b border-[#edf6f3]">
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">
                    {order.code}
                  </td>
                  <td className="px-2 py-3">{order.customer}</td>
                  <td className="px-2 py-3 text-xs">{order.phone}</td>
                  <td className="px-2 py-3">{order.date}</td>
                  <td className="px-2 py-3 font-semibold">{order.amount}</td>
                  <td className="px-2 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusColor(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-2 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${getDeliveryColor(order.delivery)}`}
                    >
                      {order.delivery}
                    </span>
                  </td>
                  <td className="px-2 py-3 text-center">
                    <OrderConfirmButton
                      orderId={order.code}
                      currentStatus={order.orderStatus}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#e2f1ed] pt-4 text-sm text-[#7f9d95]">
          <span>
            Hiển thị 1 - {Math.min(pageSize, processedOrdersList.length)} trong
            số {pageSize} đơn hàng
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              ←
            </button>
            <button
              type="button"
              className="rounded bg-[#1f775f] px-2 py-1 text-white"
            >
              1
            </button>
            <button
              type="button"
              className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
