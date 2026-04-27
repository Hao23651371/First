const summaryCards = [
  {
    title: 'Tổng doanh thu',
    value: '$48,294.00',
    trend: '+12.5%',
    statusClass: 'text-emerald-600 bg-emerald-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3v18" />
        <path d="M17 8H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7" />
      </svg>
    ),
  },
  {
    title: 'Tổng đơn hàng',
    value: '1,429',
    trend: '+5.2%',
    statusClass: 'text-blue-600 bg-blue-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 6h16" />
        <path d="M6 10h12" />
        <path d="M8 14h8" />
        <path d="M10 18h4" />
      </svg>
    ),
  },
  {
    title: 'Khách hàng mới',
    value: '342',
    trend: '+18%',
    statusClass: 'text-violet-600 bg-violet-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 19c1.5-2.7 3.6-4 6-4" />
        <path d="M16 10h5" />
        <path d="M18.5 7.5v5" />
      </svg>
    ),
  },
  {
    title: 'Cảnh báo hết hàng',
    value: '8 sản phẩm',
    trend: 'Cần nhập thêm',
    statusClass: 'text-rose-600 bg-rose-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="m12 3 9 16H3z" />
        <path d="M12 9v4" />
        <circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
] as const;

const weeklyBars = [46, 38, 42, 58, 40, 47, 42] as const;

const donutStats = [
  { name: 'Trái cây tươi', share: 55, color: '#0f766e' },
  { name: 'Rau củ hữu cơ', share: 30, color: '#22c55e' },
  { name: 'Hàng hóa khác', share: 15, color: '#86efac' },
] as const;

const latestOrders = [
  { id: '#ORD-9402', customer: 'Lê Thị Mai', product: 'Táo Envy, nho mẫu đỏ', date: '12/10/2023', status: 'Đã giao hàng', amount: '$124.50' },
  { id: '#ORD-9403', customer: 'Trần Văn Nam', product: 'Sầu riêng Musang King', date: '12/10/2023', status: 'Đang xử lý', amount: '$210.00' },
  { id: '#ORD-9404', customer: 'Nguyễn Thùy Chi', product: 'Combo rau củ hữu cơ', date: '11/10/2023', status: 'Đã giao hàng', amount: '$45.20' },
  { id: '#ORD-9405', customer: 'Phạm Hoàng Bách', product: 'Cherry New Zealand (1kg)', date: '11/10/2023', status: 'Đã hủy', amount: '$89.00' },
] as const;

function getStatusClass(status: string): string {
  if (status === 'Đã giao hàng') {
    return 'bg-emerald-100 text-emerald-700';
  }

  if (status === 'Đang xử lý') {
    return 'bg-amber-100 text-amber-700';
  }

  return 'bg-rose-100 text-rose-700';
}

export function AdminDashboard() {
  return (
    <>
      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div>
          <h1 className="text-xl font-bold text-[#123f36]">Bảng điều khiển quản trị</h1>
          <p className="text-sm text-[#63837b]">Theo dõi doanh thu, đơn hàng và tồn kho của cửa hàng.</p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <article key={card.title} className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ecf6f4] text-[#2d6b60]">{card.icon}</span>
              <span className={`rounded-full px-2 py-1 text-xs font-semibold ${card.statusClass}`}>{card.trend}</span>
            </div>
            <p className="text-sm text-[#5e7e76]">{card.title}</p>
            <p className="mt-1 text-xl font-bold text-[#123f36]">{card.value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[2fr_1fr]">
        <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#1f6053]">Xu hướng doanh thu</h2>
              <p className="text-sm text-[#63837b]">Thống kê dữ liệu 7 ngày qua</p>
            </div>
            <button type="button" className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm text-[#3a665d]">
              Tuần này
            </button>
          </div>

          <div className="grid h-[240px] grid-cols-7 items-end gap-2 rounded-xl bg-[#f4fbf9] p-3">
            {weeklyBars.map((bar, index) => (
              <div key={index} className="flex h-full flex-col items-center justify-end gap-2">
                <div
                  className={index === 3 ? 'w-full rounded-md bg-[#88aaa2]' : 'w-full rounded-md bg-[#b8cfca]'}
                  style={{ height: `${bar}%` }}
                />
                <span className="text-xs text-[#6c8a83]">{index + 2 >= 8 ? 'Chủ nhật' : `Thứ ${index + 2}`}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
          <h2 className="text-base font-semibold text-[#1f6053]">Cơ cấu danh mục</h2>
          <p className="text-sm text-[#63837b]">Phân bổ doanh thu theo ngành hàng</p>

          <div className="mx-auto my-6 grid h-44 w-44 place-items-center rounded-full bg-[conic-gradient(#0f766e_0deg_198deg,#22c55e_198deg_306deg,#86efac_306deg_360deg)]">
            <div className="grid h-30 w-30 place-items-center rounded-full bg-white text-center">
              <p className="text-2xl font-black text-[#1d594d]">100%</p>
              <p className="text-[11px] font-medium uppercase text-[#7a9b93]">Tổng dữ liệu</p>
            </div>
          </div>

          <div className="space-y-2">
            {donutStats.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm text-[#335f56]">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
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
          <h2 className="text-base font-semibold text-[#1f6053]">Đơn hàng gần đây</h2>
          <button type="button" className="text-sm font-medium text-[#2a8f76] hover:text-[#227861]">
            Xem tất cả
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Mã đơn</th>
                <th className="px-2 py-3">Khách hàng</th>
                <th className="px-2 py-3">Sản phẩm</th>
                <th className="px-2 py-3">Ngày</th>
                <th className="px-2 py-3">Trạng thái</th>
                <th className="px-2 py-3 text-right">Tổng tiền</th>
              </tr>
            </thead>
            <tbody>
              {latestOrders.map((order) => (
                <tr key={order.id} className="border-b border-[#edf6f3]">
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{order.id}</td>
                  <td className="px-2 py-3">{order.customer}</td>
                  <td className="px-2 py-3">{order.product}</td>
                  <td className="px-2 py-3">{order.date}</td>
                  <td className="px-2 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusClass(order.status)}`}>{order.status}</span>
                  </td>
                  <td className="px-2 py-3 text-right font-semibold text-[#18463d]">{order.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
