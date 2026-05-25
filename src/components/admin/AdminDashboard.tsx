/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

interface DashboardData {
  totalRevenue: number;
  totalOrders: number;
  newCustomers: number;
  lowStockProducts: number;
  recentOrders: Array<{
    id: string;
    customer: string;
    date: string;
    status: string;
    amount: number;
  }>;
  revenueChartData: Array<{
    day: string;
    label: string;
    revenue: number;
    height: number;
  }>;
  categoryBreakdown: Array<{ name: string; share: number; color: string }>;
}

const iconCurrency = (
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
);

const iconOrders = (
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
);

const iconCustomers = (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <circle cx="9" cy="8" r="3" />
    <path d="M3 19c1.5-2.7 3.6-4 6-4" />
    <path d="M16 10h5" />
    <path d="M18.5 7.5v5" />
  </svg>
);

const iconWarning = (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="m12 3 9 16H3z" />
    <path d="M12 9v4" />
    <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
  </svg>
);

function getStatusClass(status: string): string {
  const s = String(status).toLowerCase();
  if (
    s === 'completed' ||
    s === 'đã giao hàng' ||
    s === 'confirmed' ||
    s === 'đã xác nhận'
  ) {
    return 'bg-emerald-100 text-emerald-700';
  }

  if (s === 'shipping' || s === 'pending' || s === 'đang xử lý') {
    return 'bg-amber-100 text-amber-700';
  }

  return 'bg-rose-100 text-rose-700';
}

function getStatusLabel(status: string): string {
  const statusMap: Record<string, string> = {
    pending: 'Chờ xử lý',
    confirmed: 'Đã xác nhận',
    shipping: 'Đang vận chuyển',
    completed: 'Đã giao hàng',
    cancelled: 'Đã hủy',
  };
  return statusMap[status] || status;
}

function getChartDateRange() {
  const to = new Date();
  const from = new Date(to);
  from.setDate(from.getDate() - 6);
  const fmt = (d: Date) =>
    `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  return `${fmt(from)} – ${fmt(to)}`;
}

export function AdminDashboard() {
  const [data, setData] = useState<DashboardData>({
    totalRevenue: 0,
    totalOrders: 0,
    newCustomers: 0,
    lowStockProducts: 0,
    recentOrders: [],
    revenueChartData: [],
    categoryBreakdown: [
      { name: 'Trái cây tươi', share: 0, color: '#0f766e' },
      { name: 'Rau củ hữu cơ', share: 0, color: '#22c55e' },
      { name: 'Hàng hóa khác', share: 0, color: '#86efac' },
    ],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        // Fetch orders data
        const ordersRes = await fetch('/api/admin/orders');
        const ordersData = await ordersRes.json();

        // Fetch customers data
        const customersRes = await fetch('/api/admin/customers');
        const customersData = await customersRes.json();

        // Fetch products data
        const productsRes = await fetch('/api/admin/products?list=true');
        const productsData = await productsRes.json();

        // Fetch recent orders
        const recentOrdersRes = await fetch('/api/admin/orders/recent');
        const recentOrdersData = await recentOrdersRes.json();

        // Calculate new customers (from last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const newCustomersCount = (customersData.data || []).filter(
          (c: any) => {
            return new Date(c.createdAt) >= thirtyDaysAgo;
          }
        ).length;

        // Calculate low stock products (stock < 50)
        const lowStockCount = (productsData.data || []).filter(
          (p: any) => p.stock < 50
        ).length;

        // Map recent orders to display format — sort mới nhất lên đầu, tối đa 10
        const recentOrdersList = [...(recentOrdersData.data || [])]
          .sort(
            (a: any, b: any) =>
              new Date(b.orderDate ?? b.createdAt).getTime() -
              new Date(a.orderDate ?? a.createdAt).getTime()
          )
          .slice(0, 10)
          .map((order: any) => ({
            id: order.orderCode || `ORD${order.orderId}`,
            customer: order.fullName || 'Unknown',
            date: order.orderDate ?? order.createdAt,
            status: order.orderStatus,
            amount: order.totalAmount || 0,
          }));

        // Fetch real revenue data for last 7 days
        const today = new Date();
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
        const fromStr = sevenDaysAgo.toISOString().split('T')[0];
        const toStr = today.toISOString().split('T')[0];

        const reportsRes = await fetch(
          `/api/admin/reports?from=${fromStr}&to=${toStr}`
        );
        const reportsData = await reportsRes.json();
        const revenueSeries: Array<{ day: string; revenue: number }> =
          reportsData.data?.revenueSeries ?? [];

        const DAY_LABELS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
        const chartDays = Array.from({ length: 7 }, (_, i) => {
          const d = new Date(today);
          d.setDate(d.getDate() - (6 - i));
          const dayStr = d.toISOString().split('T')[0];
          const found = revenueSeries.find((s) => s.day === dayStr);
          return {
            day: dayStr,
            label: i === 6 ? 'HN' : DAY_LABELS[d.getDay()],
            revenue: found?.revenue ?? 0,
          };
        });

        const maxRev = Math.max(...chartDays.map((d) => d.revenue), 1);
        const revenueChartData = chartDays.map((d) => ({
          ...d,
          height:
            d.revenue === 0
              ? 0
              : Math.max(Math.ceil((d.revenue / maxRev) * 100), 10),
        }));

        setData({
          totalRevenue: ordersData.data?.totalRevenue || 0,
          totalOrders: ordersData.data?.totalOrders || 0,
          newCustomers: newCustomersCount,
          lowStockProducts: lowStockCount,
          recentOrders: recentOrdersList,
          revenueChartData,
          categoryBreakdown: [
            { name: 'Trái cây tươi', share: 55, color: '#0f766e' },
            { name: 'Rau củ hữu cơ', share: 30, color: '#22c55e' },
            { name: 'Hàng hóa khác', share: 15, color: '#86efac' },
          ],
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const summaryCards = [
    {
      title: 'Tổng doanh thu',
      value: isLoading ? '...' : formatCurrency(data.totalRevenue),
      trend: '+12.5%',
      statusClass: 'text-emerald-600 bg-emerald-50',
      icon: iconCurrency,
    },
    {
      title: 'Tổng đơn hàng',
      value: isLoading ? '...' : data.totalOrders.toLocaleString(),
      trend: '+5.2%',
      statusClass: 'text-blue-600 bg-blue-50',
      icon: iconOrders,
    },
    {
      title: 'Khách hàng mới',
      value: isLoading ? '...' : data.newCustomers.toLocaleString(),
      trend: '+18%',
      statusClass: 'text-violet-600 bg-violet-50',
      icon: iconCustomers,
    },
    {
      title: 'Cảnh báo hết hàng',
      value: isLoading ? '...' : `${data.lowStockProducts} sản phẩm`,
      trend: 'Cần nhập thêm',
      statusClass: 'text-rose-600 bg-rose-50',
      icon: iconWarning,
    },
  ] as const;

  return (
    <>
      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div>
          <h1 className="text-xl font-bold text-[#123f36]">
            Bảng điều khiển quản trị
          </h1>
          <p className="text-sm text-[#63837b]">
            Theo dõi doanh thu, đơn hàng và tồn kho của cửa hàng.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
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

      <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#1f6053]">
                Xu hướng doanh thu
              </h2>
              <p className="text-sm text-[#63837b]">
                Thống kê dữ liệu 7 ngày qua
              </p>
            </div>
            <span className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm text-[#3a665d]">
              {getChartDateRange()}
            </span>
          </div>

          <div className="grid h-[240px] grid-cols-7 items-end gap-2 rounded-xl bg-[#f4fbf9] p-3">
            {isLoading
              ? Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex h-full flex-col items-center justify-end gap-1.5"
                  >
                    <div
                      className="w-full animate-pulse rounded-md bg-[#d4e9e5]"
                      style={{ height: `${30 + i * 8}%` }}
                    />
                    <span className="text-[10px] text-[#6c8a83]">...</span>
                  </div>
                ))
              : data.revenueChartData.map((item, index) => (
                  <div
                    key={item.day}
                    className="group flex h-full flex-col items-center justify-end gap-1.5"
                    title={
                      item.revenue > 0
                        ? formatCurrency(item.revenue)
                        : 'Chưa có doanh thu'
                    }
                  >
                    {item.height === 0 ? (
                      <div
                        className="w-full rounded-md border border-dashed border-[#b8d9d2] bg-[#eaf5f2]"
                        style={{ height: '6%' }}
                      />
                    ) : (
                      <div
                        className={`w-full rounded-md transition-opacity group-hover:opacity-80 ${
                          index === 6 ? 'bg-[#2a8f76]' : 'bg-[#88c9ba]'
                        }`}
                        style={{ height: `${item.height}%` }}
                      />
                    )}
                    <span
                      className={`text-[10px] ${
                        index === 6
                          ? 'font-semibold text-[#2a8f76]'
                          : 'text-[#6c8a83]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
          </div>
        </article>

        <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
          <h2 className="text-base font-semibold text-[#1f6053]">
            Cơ cấu danh mục
          </h2>
          <p className="text-sm text-[#63837b]">
            Phân bổ doanh thu theo ngành hàng
          </p>

          <div className="mx-auto my-6 grid h-44 w-44 place-items-center rounded-full bg-[conic-gradient(#0f766e_0deg_198deg,#22c55e_198deg_306deg,#86efac_306deg_360deg)]">
            <div className="grid h-30 w-30 place-items-center rounded-full bg-white text-center">
              <p className="text-2xl font-black text-[#1d594d]">100%</p>
              <p className="text-[11px] font-medium uppercase text-[#7a9b93]">
                Tổng dữ liệu
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {data.categoryBreakdown.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-sm text-[#335f56]"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-semibold">{item.share}%</span>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1f6053]">
            Đơn hàng gần đây
          </h2>
          <button
            type="button"
            className="text-sm font-medium text-[#2a8f76] hover:text-[#227861]"
          >
            Xem tất cả
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Mã đơn</th>
                <th className="px-2 py-3">Khách hàng</th>
                <th className="px-2 py-3">Ngày</th>
                <th className="px-2 py-3">Trạng thái</th>
                <th className="px-2 py-3 text-right">Tổng tiền</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-2 py-3 text-center text-[#63837b]"
                  >
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : data.recentOrders.length > 0 ? (
                data.recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-[#edf6f3]">
                    <td className="px-2 py-3 font-semibold text-[#1f6658]">
                      {order.id}
                    </td>
                    <td className="px-2 py-3">{order.customer}</td>
                    <td className="px-2 py-3">
                      {new Date(order.date).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="px-2 py-3">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusClass(order.status)}`}
                      >
                        {getStatusLabel(order.status)}
                      </span>
                    </td>
                    <td className="px-2 py-3 text-right font-semibold text-[#18463d]">
                      {formatCurrency(order.amount)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-2 py-3 text-center text-[#63837b]"
                  >
                    Không có đơn hàng gần đây
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
