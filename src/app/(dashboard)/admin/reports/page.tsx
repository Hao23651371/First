'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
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

function getCurrentMonthValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
}

function getPrevMonth(value: string): string {
  const [y, m] = value.split('-').map(Number);
  if (m === 1) return `${y - 1}-12`;
  return `${y}-${String(m - 1).padStart(2, '0')}`;
}

function getNextMonth(value: string): string {
  const [y, m] = value.split('-').map(Number);
  if (m === 12) return `${y + 1}-01`;
  return `${y}-${String(m + 1).padStart(2, '0')}`;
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

function buildFullMonthSeries(
  monthValue: string,
  series: RevenuePoint[]
): RevenuePoint[] {
  const [y, m] = monthValue.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const dataMap = new Map(series.map((p) => [p.day, p]));
  const result: RevenuePoint[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const day = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    result.push(dataMap.get(day) ?? { day, revenue: 0, orders: 0 });
  }
  return result;
}

const ZOOM_STEPS = [20, 28, 38, 52, 70];

type TooltipState = {
  item: RevenuePoint;
  x: number;
  y: number;
} | null;

function BarChart({
  data,
  monthValue,
}: {
  data: RevenuePoint[];
  monthValue: string;
}) {
  const [zoomIdx, setZoomIdx] = useState(1);
  const [tooltip, setTooltip] = useState<TooltipState>(null);
  const barW = ZOOM_STEPS[zoomIdx];
  const chartH = 280;
  const barAreaH = chartH - 32;

  const full = buildFullMonthSeries(monthValue, data);
  const maxRevenue = Math.max(1, ...full.map((d) => d.revenue));
  const maxOrders = Math.max(1, ...full.map((d) => d.orders));
  const hasAnyData = full.some((d) => d.revenue > 0 || d.orders > 0);

  return (
    <div className="mt-3">
      {/* Floating tooltip — theo con chuột */}
      {tooltip && (
        <div
          className="pointer-events-none fixed z-50 rounded-xl bg-[#123f36] px-3 py-2 text-[12px] text-white shadow-2xl"
          style={{ left: tooltip.x + 14, top: tooltip.y - 10 }}
        >
          <div className="mb-1 font-bold text-[#88d8c0]">
            {Number(tooltip.item.day.slice(8))}/{tooltip.item.day.slice(5, 7)}/
            {tooltip.item.day.slice(0, 4)}
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-sm bg-[#2a8f76]" />
            <span>Doanh thu:</span>
            <span className="font-semibold">
              {formatCurrency(tooltip.item.revenue)} ₫
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-sm bg-[#a8d5c8]" />
            <span>Số đơn:</span>
            <span className="font-semibold">{tooltip.item.orders}</span>
          </div>
        </div>
      )}

      {/* Zoom controls */}
      <div className="mb-2 flex items-center justify-end gap-2">
        <span className="text-xs text-[#63837b]">Thu/Phóng:</span>
        <button
          type="button"
          onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
          disabled={zoomIdx === 0}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#d7ebe6] bg-white text-sm font-bold text-[#2a8f76] disabled:opacity-30 hover:bg-[#f4fbf9]"
        >
          −
        </button>
        <div className="flex gap-1">
          {ZOOM_STEPS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setZoomIdx(i)}
              className={`h-2 w-2 rounded-full transition-colors ${i === zoomIdx ? 'bg-[#2a8f76]' : 'bg-[#d7ebe6]'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setZoomIdx((z) => Math.min(ZOOM_STEPS.length - 1, z + 1))
          }
          disabled={zoomIdx === ZOOM_STEPS.length - 1}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#d7ebe6] bg-white text-sm font-bold text-[#2a8f76] disabled:opacity-30 hover:bg-[#f4fbf9]"
        >
          +
        </button>
      </div>

      {/* Chart scroll area */}
      <div className="overflow-x-auto rounded-xl bg-[#f4fbf9] p-3">
        <div style={{ width: full.length * (barW + 4), minWidth: '100%' }}>
          <div className="flex items-end gap-1" style={{ height: chartH }}>
            {full.map((item, idx) => {
              const hasData = item.revenue > 0 || item.orders > 0;
              const revenueH =
                hasData && maxRevenue > 0
                  ? Math.max(
                      6,
                      Math.round(
                        (item.revenue / maxRevenue) * (barAreaH * 0.65)
                      )
                    )
                  : 0;
              const ordersH =
                hasData && maxOrders > 0
                  ? Math.max(
                      4,
                      Math.round((item.orders / maxOrders) * (barAreaH * 0.28))
                    )
                  : 0;
              const dayNum = Number(item.day.slice(8));
              const showLabel = barW >= 28 || dayNum % 2 === 1;
              const isHovered = tooltip?.item.day === item.day;

              return (
                <div
                  key={`bar-${idx}`}
                  className="relative flex shrink-0 flex-col items-center justify-end cursor-crosshair"
                  style={{ width: barW }}
                  onMouseEnter={(e) =>
                    setTooltip({ item, x: e.clientX, y: e.clientY })
                  }
                  onMouseMove={(e) =>
                    setTooltip({ item, x: e.clientX, y: e.clientY })
                  }
                  onMouseLeave={() => setTooltip(null)}
                >
                  {/* Bars */}
                  <div
                    className="flex w-full flex-col items-center justify-end gap-[2px] transition-opacity duration-150"
                    style={{
                      height: barAreaH,
                      opacity: tooltip && !isHovered ? 0.45 : 1,
                    }}
                  >
                    {hasData ? (
                      <>
                        {ordersH > 0 && (
                          <div
                            className="w-full rounded-t bg-[#a8d5c8] transition-all duration-300"
                            style={{ height: ordersH }}
                          />
                        )}
                        {revenueH > 0 && (
                          <div
                            className="w-full rounded-t bg-gradient-to-t from-[#1f7a63] to-[#2a8f76] transition-all duration-300"
                            style={{ height: revenueH }}
                          />
                        )}
                      </>
                    ) : (
                      <div
                        className="w-full rounded-t bg-[#ddf0ea]"
                        style={{ height: 4 }}
                      />
                    )}
                  </div>

                  {/* Day label */}
                  <div
                    className="mt-1 w-full text-center leading-none text-[#6c8a83]"
                    style={{ fontSize: barW >= 38 ? 11 : 9 }}
                  >
                    {showLabel ? dayNum : ''}
                  </div>
                </div>
              );
            })}
          </div>

          {!hasAnyData && (
            <p className="mt-2 text-center text-xs text-[#63837b]">
              Không có dữ liệu trong tháng này
            </p>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex items-center justify-center gap-5 text-xs text-[#5e7e76]">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-sm bg-gradient-to-t from-[#1f7a63] to-[#2a8f76]" />
          <span>Doanh thu</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-sm bg-[#a8d5c8]" />
          <span>Số đơn</span>
        </div>
      </div>
    </div>
  );
}

function TopProductsChart({ data }: { data: TopProduct[] }) {
  const maxQty = Math.max(1, ...data.map((d) => d.quantity));

  if (data.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-sm text-[#63837b]">
        Không có dữ liệu
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-3">
      {data.map((item, idx) => {
        const pct = Math.max(4, Math.round((item.quantity / maxQty) * 100));
        const shortName =
          item.productName.length > 22
            ? item.productName.slice(0, 22) + '…'
            : item.productName;
        return (
          <div key={item.productId} className="flex items-center gap-2">
            <span className="w-5 shrink-0 text-right text-xs font-bold text-[#2a8f76]">
              {idx + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex items-center justify-between">
                <span
                  className="truncate text-xs font-semibold text-[#1f5043]"
                  title={item.productName}
                >
                  {shortName}
                </span>
                <span className="ml-2 shrink-0 text-xs text-[#5e7e76]">
                  {item.quantity} kg/hộp
                </span>
              </div>
              <div className="h-4 w-full overflow-hidden rounded-full bg-[#e8f5f1]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2a8f76] to-[#5ec4a7] transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function AdminReportsPage() {
  const [monthValue, setMonthValue] = useState(getCurrentMonthValue);
  const [payload, setPayload] = useState<ReportPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const monthRange = useMemo(() => getMonthRange(monthValue), [monthValue]);

  const loadReportData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/admin/reports?from=${monthRange.from}&to=${monthRange.to}`,
        {
          credentials: 'include',
        }
      );
      if (!res.ok) throw new Error('Không thể tải dữ liệu báo cáo');
      const json = await res.json();
      setPayload(json.data ?? null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Không thể tải dữ liệu báo cáo'
      );
    } finally {
      setLoading(false);
    }
  }, [monthRange.from, monthRange.to]);

  useEffect(() => {
    void loadReportData();
  }, [loadReportData]);

  const summary = payload?.summary;
  const revenueSeries = payload?.revenueSeries ?? [];
  const statusBreakdown = payload?.statusBreakdown ?? [];
  const topProducts = payload?.topProducts ?? [];
  const inventoryAlerts = payload?.inventoryAlerts ?? [];

  const [year, month] = monthValue.split('-');
  const monthLabel = `Tháng ${Number(month)}/${year}`;

  const currentMonthValue = getCurrentMonthValue();
  const isCurrentMonth = monthValue === currentMonthValue;
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);
  const monthOptions = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <AdminShell>
      <div className="space-y-5">
        {/* Header */}
        <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-xl font-bold text-[#123f36]">
                Báo cáo quản trị
              </h1>
              <p className="text-sm text-[#63837b]">
                {monthLabel} — Thống kê doanh thu, đơn hàng và sản phẩm bán
                chạy.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Prev month */}
              <button
                type="button"
                onClick={() => setMonthValue(getPrevMonth(monthValue))}
                title="Tháng trước"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d7ebe6] bg-white text-[#2a8f76] transition-colors hover:bg-[#f4fbf9]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  className="h-4 w-4"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              {/* Month select */}
              <select
                value={Number(month)}
                onChange={(e) =>
                  setMonthValue(
                    `${year}-${String(e.target.value).padStart(2, '0')}`
                  )
                }
                className="rounded-lg border border-[#d7ebe6] bg-white px-3 py-2 text-sm font-semibold text-[#123f36] focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
              >
                {monthOptions.map((m) => (
                  <option key={m} value={m}>
                    Tháng {m}
                  </option>
                ))}
              </select>

              {/* Year select */}
              <select
                value={Number(year)}
                onChange={(e) => setMonthValue(`${e.target.value}-${month}`)}
                className="rounded-lg border border-[#d7ebe6] bg-white px-3 py-2 text-sm font-semibold text-[#123f36] focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>

              {/* Next month */}
              <button
                type="button"
                onClick={() => setMonthValue(getNextMonth(monthValue))}
                title="Tháng sau"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d7ebe6] bg-white text-[#2a8f76] transition-colors hover:bg-[#f4fbf9]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  className="h-4 w-4"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              {/* Jump to current month */}
              {!isCurrentMonth && (
                <button
                  type="button"
                  onClick={() => setMonthValue(currentMonthValue)}
                  title="Quay về tháng hiện tại"
                  className="rounded-lg border border-[#2a8f76] bg-[#f4fbf9] px-3 py-2 text-xs font-semibold text-[#2a8f76] transition-colors hover:bg-[#e6f5f1]"
                >
                  Tháng này
                </button>
              )}

              {/* Refresh */}
              <button
                type="button"
                onClick={() => void loadReportData()}
                disabled={loading}
                title="Làm mới dữ liệu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d7ebe6] bg-white text-[#2a8f76] transition-colors hover:bg-[#f4fbf9] disabled:opacity-40"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
                >
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M3 21v-5h5" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {error ? (
          <section className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </section>
        ) : null}

        {/* KPI Cards */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-xs text-[#5e7e76]">Doanh thu hoàn thành</p>
            <p className="mt-1 text-lg font-bold text-[#123f36]">
              {loading ? '...' : formatCurrency(summary?.totalRevenue ?? 0)}
            </p>
            <p className="text-[10px] text-[#7f9d95]">VND</p>
          </article>
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-xs text-[#5e7e76]">Tổng đơn hàng</p>
            <p className="mt-1 text-lg font-bold text-[#123f36]">
              {loading
                ? '...'
                : (summary?.totalOrders ?? 0).toLocaleString('vi-VN')}
            </p>
            <p className="text-[10px] text-[#7f9d95]">đơn trong tháng</p>
          </article>
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-xs text-[#5e7e76]">Tỉ lệ hủy đơn</p>
            <p className="mt-1 text-lg font-bold text-[#e05252]">
              {loading ? '...' : `${summary?.cancellationRate ?? 0}%`}
            </p>
            <p className="text-[10px] text-[#7f9d95]">
              {summary?.cancelledOrders ?? 0} đơn hủy
            </p>
          </article>
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <p className="text-xs text-[#5e7e76]">Khách mới / quay lại</p>
            <p className="mt-1 text-lg font-bold text-[#123f36]">
              {loading
                ? '...'
                : `${summary?.newCustomers ?? 0} / ${summary?.returningCustomers ?? 0}`}
            </p>
            <p className="text-[10px] text-[#7f9d95]">tài khoản</p>
          </article>
        </section>

        {/* Revenue Chart + Status Breakdown */}
        <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">
              Doanh thu theo từng ngày
            </h2>
            <p className="text-xs text-[#63837b]">
              Mỗi cột = 1 ngày trong {monthLabel}
            </p>
            {loading ? (
              <div className="mt-4 flex h-[260px] items-center justify-center text-sm text-[#63837b]">
                Đang tải...
              </div>
            ) : (
              <BarChart data={revenueSeries} monthValue={monthValue} />
            )}
          </article>

          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">
              Trạng thái đơn hàng
            </h2>
            <p className="text-xs text-[#63837b]">{monthLabel}</p>
            <div className="mt-4 space-y-2">
              {loading ? (
                <p className="text-sm text-[#63837b]">Đang tải...</p>
              ) : statusBreakdown.length === 0 ? (
                <p className="text-sm text-[#63837b]">Không có đơn hàng</p>
              ) : (
                statusBreakdown.map((item, idx) => (
                  <div
                    key={`status-${idx}`}
                    className="flex w-full items-center justify-between rounded-lg bg-[#f4fbf9] px-3 py-2 text-sm text-[#365f56]"
                  >
                    <span>{normalizeStatus(item.status)}</span>
                    <span className="font-bold">{item.count}</span>
                  </div>
                ))
              )}
            </div>
          </article>
        </section>

        {/* Top Products */}
        <section className="grid gap-4 xl:grid-cols-2">
          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">
              Top trái cây bán nhiều nhất
            </h2>
            <p className="text-xs text-[#63837b]">
              Theo số lượng bán trong {monthLabel}
            </p>
            {loading ? (
              <div className="mt-4 text-sm text-[#63837b]">Đang tải...</div>
            ) : (
              <TopProductsChart data={topProducts} />
            )}
          </article>

          <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">
              Top doanh thu sản phẩm
            </h2>
            <p className="text-xs text-[#63837b]">{monthLabel}</p>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#365f56]">
                <thead>
                  <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                    <th className="px-2 py-2">#</th>
                    <th className="px-2 py-2">Sản phẩm</th>
                    <th className="px-2 py-2 text-right">Doanh thu</th>
                    <th className="px-2 py-2 text-right">SL</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-2 py-3 text-center text-[#63837b]"
                      >
                        Đang tải...
                      </td>
                    </tr>
                  ) : topProducts.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-2 py-3 text-center text-[#63837b]"
                      >
                        Không có dữ liệu
                      </td>
                    </tr>
                  ) : (
                    topProducts.map((item, idx) => (
                      <tr
                        key={`product-${idx}`}
                        className="border-b border-[#edf6f3]"
                      >
                        <td className="px-2 py-2 text-xs text-[#7f9d95]">
                          {idx + 1}
                        </td>
                        <td className="px-2 py-2 text-xs font-semibold text-[#1f6658]">
                          {item.productName}
                        </td>
                        <td className="px-2 py-2 text-right text-xs">
                          {formatCurrency(item.revenue)}
                        </td>
                        <td className="px-2 py-2 text-right text-xs">
                          {item.quantity}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </article>
        </section>

        {/* Inventory Alerts */}
        {inventoryAlerts.length > 0 && (
          <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
            <h2 className="text-base font-semibold text-[#1f6053]">
              Cảnh báo tồn kho
            </h2>
            <p className="text-xs text-[#63837b]">
              Sản phẩm tồn kho dưới 50 hoặc có lượng bán trong kỳ
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-sm text-[#365f56]">
                <thead>
                  <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                    <th className="px-2 py-2">Sản phẩm</th>
                    <th className="px-2 py-2 text-right">Tồn kho</th>
                    <th className="px-2 py-2 text-right">Đã bán</th>
                    <th className="px-2 py-2 text-right">Sell-through</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryAlerts.slice(0, 10).map((item, idx) => (
                    <tr
                      key={`inv-${idx}`}
                      className="border-b border-[#edf6f3]"
                    >
                      <td className="px-2 py-2 font-semibold text-[#1f6658]">
                        {item.productName}
                      </td>
                      <td
                        className={`px-2 py-2 text-right font-semibold ${item.stock < 20 ? 'text-red-600' : item.stock < 50 ? 'text-yellow-600' : 'text-[#365f56]'}`}
                      >
                        {item.stock}
                      </td>
                      <td className="px-2 py-2 text-right">
                        {item.soldQuantity}
                      </td>
                      <td className="px-2 py-2 text-right">
                        {item.sellThroughRate}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </AdminShell>
  );
}
