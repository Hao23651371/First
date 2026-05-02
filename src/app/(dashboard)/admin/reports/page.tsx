'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AdminShell } from '@/components/admin/AdminShell';
import { formatCurrency } from '@/utils/formatCurrency';

type ReportSummary = {
  totalRevenue: number;
  totalOrders: number;
  cancelledOrders: number;
  cancellationRate: number;
  newCustomers: number;
  returningCustomers: number;
  lowStockProducts: number;
};

type RevenuePoint = {
  day: string;
  revenue: number;
  orders: number;
};

type StatusPoint = {
  status: string;
  count: number;
};

type TopProduct = {
  productId: string;
  productName: string;
  revenue: number;
  quantity: number;
  orders: number;
};

type InventoryAlert = {
  productId: string;
  productName: string;
  stock: number;
  soldQuantity: number;
  sellThroughRate: number;
};

type ReportPayload = {
  range: { from: string; to: string };
  summary: ReportSummary;
  revenueSeries: RevenuePoint[];
  statusBreakdown: StatusPoint[];
  topProducts: TopProduct[];
  inventoryAlerts: InventoryAlert[];
};

type DrillOrder = {
  id: string;
  code: string;
  orderDate: string;
  orderStatus: string;
  totalAmount: number;
  fullName: string;
};

function getCurrentMonthValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function getMonthRange(monthValue: string) {
  const [year, month] = monthValue.split('-').map(Number);
  const start = new Date(year, month - 1, 1);
  const end = new Date(year, month, 0);
  return {
    from: start.toISOString().slice(0, 10),
    to: end.toISOString().slice(0, 10),
  };
}

function normalizeStatus(status: string) {
  const map: Record<string, string> = {
    pending: 'Chờ xử lý',
    confirmed: 'Đã xác nhận',
    shipping: 'Đang giao',
    completed: 'Đã hoàn thành',
    cancelled: 'Đã hủy',
  };
  return map[status] ?? status;
}

export default function AdminReportsPage() {
  const [monthValue, setMonthValue] = useState(getCurrentMonthValue);
  const [payload, setPayload] = useState<ReportPayload | null>(null);
  const [orders, setOrders] = useState<DrillOrder[]>([]);
  const [loadingReport, setLoadingReport] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeStatusFilter, setActiveStatusFilter] = useState<string | null>(null);
  const [activeProductFilter, setActiveProductFilter] = useState<{ id: string; name: string } | null>(null);

  const monthRange = useMemo(() => getMonthRange(monthValue), [monthValue]);

  const loadReportData = useCallback(async () => {
    setLoadingReport(true);
    try {
      const res = await fetch(`/api/admin/reports?from=${monthRange.from}&to=${monthRange.to}`, {
        credentials: 'include',
      });

      if (!res.ok) {
        throw new Error('Khong the tai du lieu bao cao');
      }

      const json = await res.json();
      setPayload(json.data ?? null);
    } finally {
      setLoadingReport(false);
    }
  }, [monthRange.from, monthRange.to]);

  const loadDrillOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      const params = new URLSearchParams({
        from: monthRange.from,
        to: monthRange.to,
        page: '1',
        pageSize: '12',
      });

      if (activeStatusFilter) {
        params.set('status', activeStatusFilter);
      }

      if (activeProductFilter?.id) {
        params.set('productId', activeProductFilter.id);
      }

      const res = await fetch(`/api/admin/reports/orders?${params.toString()}`, {
        credentials: 'include',
      });

      if (!res.ok) {
        throw new Error('Khong the tai danh sach don hang');
      }

      const json = await res.json();
      setOrders(json.data ?? []);
    } finally {
      setLoadingOrders(false);
    }
  }, [monthRange.from, monthRange.to, activeStatusFilter, activeProductFilter?.id]);

  useEffect(() => {
    async function loadAll() {
      setError(null);
      try {
        await Promise.all([loadReportData(), loadDrillOrders()]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Khong the tai du lieu bao cao');
      }
    }

    void loadAll();
  }, [loadReportData, loadDrillOrders]);

  const handleExportExcel = useCallback(async () => {
    try {
      const params = new URLSearchParams({
        from: monthRange.from,
        to: monthRange.to,
      });

      if (activeStatusFilter) {
        params.set('status', activeStatusFilter);
      }

      if (activeProductFilter?.id) {
        params.set('productId', activeProductFilter.id);
      }

      const res = await fetch(`/api/admin/reports/export?${params.toString()}`, {
        credentials: 'include',
      });

      if (!res.ok) {
        throw new Error('Khong the xuat file Excel');
      }

      const blob = await res.blob();
      const fileName = `bao-cao-admin-${monthRange.from}-${monthRange.to}.xlsx`;
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = fileName;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Khong the xuat file Excel');
    }
  }, [monthRange.from, monthRange.to, activeStatusFilter, activeProductFilter?.id]);

  const summary = payload?.summary;
  const revenueSeries = payload?.revenueSeries ?? [];
  const statusBreakdown = payload?.statusBreakdown ?? [];
  const topProducts = payload?.topProducts ?? [];
  const inventoryAlerts = payload?.inventoryAlerts ?? [];

  const maxRevenue = Math.max(1, ...revenueSeries.map((item) => item.revenue));

  return (
    <AdminShell>
      <div className="space-y-5">
        <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#123f36]">Báo cáo quản trị</h1>
              <p className="text-sm text-[#63837b]">Theo dõi KPI theo tháng, drill-down theo trạng thái đơn và sản phẩm.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="month"
                value={monthValue}
                onChange={(e) => {
                  setMonthValue(e.target.value);
                  setActiveStatusFilter(null);
                  setActiveProductFilter(null);
                }}
                className="rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleExportExcel}
                className="rounded-lg bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#227861]"
              >
                Xuất Excel (.xlsx)
              </button>
            </div>
          </div>
        </section>

        {error ? (
          <section className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</section>
        ) : null}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-sm text-[#5e7e76]">Doanh thu hoàn thành</p>
            <p className="mt-1 text-2xl font-bold text-[#123f36]">{loadingReport ? '...' : `${formatCurrency(summary?.totalRevenue ?? 0)} VND`}</p>
          </article>
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-sm text-[#5e7e76]">Tổng đơn hàng</p>
            <p className="mt-1 text-2xl font-bold text-[#123f36]">{loadingReport ? '...' : (summary?.totalOrders ?? 0).toLocaleString('vi-VN')}</p>
          </article>
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-sm text-[#5e7e76]">Tỉ lệ hủy đơn</p>
            <p className="mt-1 text-2xl font-bold text-[#123f36]">{loadingReport ? '...' : `${summary?.cancellationRate ?? 0}%`}</p>
          </article>
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-sm text-[#5e7e76]">Khách mới / quay lại</p>
            <p className="mt-1 text-2xl font-bold text-[#123f36]">{loadingReport ? '...' : `${summary?.newCustomers ?? 0} / ${summary?.returningCustomers ?? 0}`}</p>
          </article>
        </section>

        <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">Doanh thu theo ngày</h2>
            <p className="text-sm text-[#63837b]">Trong tháng đã chọn</p>
            <div className="mt-4 grid h-[220px] grid-cols-7 items-end gap-2 rounded-xl bg-[#f4fbf9] p-3">
              {revenueSeries.slice(-14).map((item) => (
                <div key={item.day} className="flex h-full flex-col items-center justify-end gap-1">
                  <div className="w-full rounded-md bg-[#88aaa2]" style={{ height: `${Math.max(8, Math.round((item.revenue / maxRevenue) * 100))}%` }} />
                  <span className="text-[10px] text-[#6c8a83]">{item.day.slice(-2)}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">Trạng thái đơn hàng</h2>
            <div className="mt-4 space-y-2">
              {statusBreakdown.map((item) => {
                const isActive = activeStatusFilter === item.status;
                return (
                  <button
                    key={item.status}
                    type="button"
                    onClick={() => {
                      setActiveStatusFilter(item.status);
                      setActiveProductFilter(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-[#dff3ed] text-[#1f6658]' : 'bg-[#f4fbf9] text-[#365f56]'}`}
                    title="Click để lọc drill-down theo trạng thái"
                  >
                    <span>{normalizeStatus(item.status)}</span>
                    <span className="font-semibold">{item.count}</span>
                  </button>
                );
              })}
            </div>
          </article>
        </section>

        <section className="grid gap-4 xl:grid-cols-2">
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">Top sản phẩm theo doanh thu</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#365f56]">
                <thead>
                  <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                    <th className="px-2 py-3">Sản phẩm</th>
                    <th className="px-2 py-3 text-right">Doanh thu</th>
                    <th className="px-2 py-3 text-right">SL bán</th>
                  </tr>
                </thead>
                <tbody>
                  {topProducts.map((item) => {
                    const isActive = activeProductFilter?.id === item.productId;
                    return (
                      <tr key={item.productId} className="border-b border-[#edf6f3]">
                        <td className="px-2 py-3 font-semibold text-[#1f6658]">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveProductFilter({ id: item.productId, name: item.productName });
                              setActiveStatusFilter(null);
                            }}
                            className={`rounded px-2 py-1 text-left ${isActive ? 'bg-[#dff3ed]' : 'hover:bg-[#f4fbf9]'}`}
                            title="Click để lọc drill-down theo sản phẩm"
                          >
                            {item.productName}
                          </button>
                        </td>
                        <td className="px-2 py-3 text-right">{formatCurrency(item.revenue)}</td>
                        <td className="px-2 py-3 text-right">{item.quantity}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </article>

          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">Cảnh báo tồn kho / tốc độ bán</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#365f56]">
                <thead>
                  <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                    <th className="px-2 py-3">Sản phẩm</th>
                    <th className="px-2 py-3 text-right">Tồn</th>
                    <th className="px-2 py-3 text-right">Đã bán</th>
                    <th className="px-2 py-3 text-right">Sell-through</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryAlerts.slice(0, 10).map((item) => (
                    <tr key={item.productId} className="border-b border-[#edf6f3]">
                      <td className="px-2 py-3 font-semibold text-[#1f6658]">{item.productName}</td>
                      <td className="px-2 py-3 text-right">{item.stock}</td>
                      <td className="px-2 py-3 text-right">{item.soldQuantity}</td>
                      <td className="px-2 py-3 text-right">{item.sellThroughRate}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#1f6053]">Drill-down đơn hàng trong kỳ</h2>
            <div className="flex flex-wrap items-center gap-2">
              {activeStatusFilter ? (
                <span className="rounded-full bg-[#eaf8f4] px-3 py-1 text-xs font-semibold text-[#1f6658]">
                  Trạng thái: {normalizeStatus(activeStatusFilter)}
                </span>
              ) : null}
              {activeProductFilter ? (
                <span className="rounded-full bg-[#eaf8f4] px-3 py-1 text-xs font-semibold text-[#1f6658]">
                  Sản phẩm: {activeProductFilter.name}
                </span>
              ) : null}
              {(activeStatusFilter || activeProductFilter) ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveStatusFilter(null);
                    setActiveProductFilter(null);
                  }}
                  className="rounded-full border border-[#d7ebe6] px-3 py-1 text-xs font-semibold text-[#1f6658] hover:bg-[#f4fbf9]"
                >
                  Xóa bộ lọc
                </button>
              ) : null}
              <Link href="/admin/orders" className="text-sm font-medium text-[#2a8f76] hover:text-[#227861]">
                Mở trang đơn hàng đầy đủ
              </Link>
            </div>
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
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-[#edf6f3]">
                    <td className="px-2 py-3 font-semibold text-[#1f6658]">{order.code}</td>
                    <td className="px-2 py-3">{order.fullName}</td>
                    <td className="px-2 py-3">{new Date(order.orderDate).toLocaleDateString('vi-VN')}</td>
                    <td className="px-2 py-3">{normalizeStatus(order.orderStatus)}</td>
                    <td className="px-2 py-3 text-right font-semibold">{formatCurrency(order.totalAmount)}</td>
                  </tr>
                ))}
                {!loadingOrders && orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-2 py-3 text-center text-[#63837b]">
                      Không có đơn hàng phù hợp với bộ lọc hiện tại.
                    </td>
                  </tr>
                ) : null}
                {loadingOrders ? (
                  <tr>
                    <td colSpan={5} className="px-2 py-3 text-center text-[#63837b]">
                      Đang tải danh sách đơn hàng...
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
