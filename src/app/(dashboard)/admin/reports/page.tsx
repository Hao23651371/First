import { AdminShell } from '@/components/admin/AdminShell';

const salesPoints = [
  { label: 'T1', value: 32 },
  { label: 'T2', value: 48 },
  { label: 'T3', value: 28 },
  { label: 'T4', value: 62 },
  { label: 'T5', value: 38 },
  { label: 'T6', value: 52 },
  { label: 'T7', value: 44 },
  { label: 'T8', value: 65 },
  { label: 'T9', value: 58 },
  { label: 'T10', value: 72 },
];

const topProducts = [
  { name: 'Xoài Cát Hòa Lộc', value: 842, color: 'bg-[#14532d]' },
  { name: 'Bk Sáp Đắk Lắk', value: 615, color: 'bg-[#0f766e]' },
  { name: 'Nho Mẫu Đen', value: 492, color: 'bg-[#14b8a6]' },
];

const productPerformance = [
  { name: 'Xoài Cát Hòa Lộc', sold: '2,450 kg', revenue: '185M VND', orders: '85 Đơn', icon: '🥭' },
  { name: 'Bk Sáp Đắk Lắk', sold: '1,820 kg', revenue: '122M VND', orders: '60 Đơn', icon: '🥑' },
  { name: 'Nho Mẫu Đen', sold: '850 kg', revenue: '340M VND', orders: '45 Đơn', icon: '🍇' },
  { name: 'Sầu Riêng Ri6', sold: '1,100 kg', revenue: '215M VND', orders: '30 Đơn', icon: '🥭' },
];

function ChartDot({ value }: { value: number }) {
  return (
    <div className="relative h-2 rounded-full bg-[#dcf3ee]">
      <div className="absolute inset-y-0 left-0 rounded-full bg-[#10716c]" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function AdminReportsPage() {
  return (
    <AdminShell>
      <div className="space-y-5">
        <section className="rounded-3xl bg-white p-6 shadow-[0_12px_34px_rgba(27,83,72,0.08)]">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#1d5245]">Phân tích Báo cáo</p>
              <h1 className="mt-1 text-3xl font-black text-[#0f4339]">Theo dõi hiệu suất kinh doanh thời gian thực</h1>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button className="inline-flex items-center gap-2 rounded-full border border-[#d4f1eb] bg-[#f5fdfa] px-4 py-2 text-sm font-semibold text-[#0f6e5f]">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#d9f4ee] text-[#0d6d59]">📅</span>
                specific - specific
              </button>
              <button className="inline-flex items-center gap-2 rounded-full bg-[#0f513d] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(15,81,61,0.18)] hover:bg-[#104e3b]">
                <span>📤</span>
                Xuất báo cáo
              </button>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
            <div className="rounded-[28px] bg-[#f7fdfa] p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-[#164039]">So sánh Doanh thu</h2>
                  <p className="text-sm text-[#4b6b61]">2024 so với 2023</p>
                </div>
                <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1f5d4c] shadow-[0_4px_20px_rgba(16,81,61,0.08)]">
                  Tháng 10, 2023
                </div>
              </div>

              <div className="relative h-[260px] rounded-[28px] border border-[#d6f2e9] bg-white p-6">
                <div className="absolute left-6 top-6 rounded-full bg-[#0f513d] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_10px_20px_rgba(15,81,61,0.14)]">2024</div>
                <div className="absolute right-6 top-6 rounded-full bg-[#eefdf7] px-3 py-1 text-xs font-semibold text-[#115c45]">2023</div>
                <div className="absolute inset-x-6 bottom-6 top-24">
                  <div className="h-full rounded-[28px] bg-gradient-to-b from-[#e6faf4] to-transparent" />
                </div>
                <div className="relative z-10 h-full">
                  <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(255,255,255,0.35),transparent)]" />
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-[#d3ebe3]" />
                  <div className="relative h-full">
                    {salesPoints.map((point, index) => (
                      <div
                        key={point.label}
                        className="absolute bottom-6 flex flex-col items-center"
                        style={{ left: `${index * 10}%`, transform: 'translateX(-50%)' }}
                      >
                        <div className="mb-2 h-2 w-2 rounded-full bg-[#064c40] shadow-[0_0_0_8px_rgba(15,81,61,0.08)]" />
                        <div className="h-[calc(100%-40px)] w-0.5 bg-[#0f513d]" style={{ height: `${point.value * 1.8}%` }} />
                        <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4c6a5f]">{point.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(15,81,61,0.07)]">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1f5d4c]">Tổng đơn hàng (Tháng 10)</p>
              <div className="mt-6 rounded-[28px] bg-[#f2fff9] p-8 text-center">
                <p className="text-6xl font-black text-[#104e3b]">250</p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#356953]">Đơn</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-3xl bg-white p-6 shadow-[0_12px_30px_rgba(15,81,61,0.08)]">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[#134837]">Sản phẩm bán chạy nhất</h2>
                <p className="text-sm text-[#5b766c]">Dữ liệu theo số lượng đơn</p>
              </div>
              <button className="rounded-full bg-[#eaf9f3] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0f5d47]">
                Xem tất cả sản phẩm
              </button>
            </div>

            <div className="space-y-4">
              {topProducts.map((product) => (
                <div key={product.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm font-semibold text-[#174c39]">
                    <span>{product.name}</span>
                    <span>{product.value} dkn</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-[#e7f5ef]">
                    <div className={`${product.color} h-full rounded-full`} style={{ width: `${Math.min(product.value / 1.2, 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl bg-white p-6 shadow-[0_12px_30px_rgba(15,81,61,0.08)]">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-[#134837]">Hiệu suất sản phẩm</h2>
              <p className="text-sm text-[#5b766c]">Hiển thị doanh thu, số lượng bán và đơn hàng</p>
            </div>
            <div className="space-y-4">
              {productPerformance.map((item) => (
                <div key={item.name} className="grid gap-3 rounded-3xl border border-[#e6f6f0] bg-[#f8fdf8] p-4 sm:grid-cols-[auto_1fr]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl shadow-[0_6px_18px_rgba(15,81,61,0.08)]">{item.icon}</div>
                  <div className="grid gap-1 text-sm text-[#1f5446]">
                    <p className="font-semibold text-[#114235]">{item.name}</p>
                    <div className="flex flex-wrap gap-2 text-xs text-[#3f6f60]">
                      <span>Đã bán: {item.sold}</span>
                      <span>Doanh thu: {item.revenue}</span>
                      <span>Số đơn: {item.orders}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </AdminShell>
  );
}
