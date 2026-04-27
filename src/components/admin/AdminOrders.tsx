const ordersMetrics = [
  {
    title: 'Tổng Đơn Hàng',
    value: '1,284',
    trend: '+12.5%',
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
    title: 'Đang Xử Lý',
    value: '42',
    trend: '5 gian hàng nhập dữu',
    statusClass: 'text-amber-600 bg-amber-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    title: 'Hoàn Thành',
    value: '156',
    trend: 'Hoàn thành: 98%',
    statusClass: 'text-emerald-600 bg-emerald-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
  {
    title: 'Tổng Doanh Thu',
    value: '$24,402',
    trend: '+8.2% lần trước đó',
    statusClass: 'text-emerald-600 bg-emerald-50',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3v18" />
        <path d="M17 8H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7" />
      </svg>
    ),
  },
] as const;

const ordersList = [
  { id: '#ORD-9402', customer: 'Nguyễn Thị An', date: '12/05/2024', amount: '$124.50', status: 'Đã Thành Toán', delivery: 'Đang Giao', action: 'Xem' },
  { id: '#ORD-9398', customer: 'Trần Minh Hiệu', date: '12/05/2024', amount: '$89.00', status: 'Chờ Xác Nhận', delivery: 'Đã Giao', action: 'Xem' },
  { id: '#ORD-9391', customer: 'Phạm Lân Anh', date: '11/05/2024', amount: '$210.20', status: 'Đã Thành Toán', delivery: 'Đã Giao', action: 'Xem' },
  { id: '#ORD-9385', customer: 'Lê Hoàng Nam', date: '11/05/2024', amount: '$45.15', status: 'Hoàn Trả/Hủy', delivery: 'Đã Hủy', action: 'Xem' },
  { id: '#ORD-9380', customer: 'Võ Minh Anh', date: '10/05/2024', amount: '$560.00', status: 'Đã Thành Toán', delivery: 'Đã Giao', action: 'Xem' },
] as const;

function getStatusColor(status: string): string {
  if (status === 'Đã Thành Toán') return 'bg-emerald-100 text-emerald-700';
  if (status === 'Chờ Xác Nhận') return 'bg-amber-100 text-amber-700';
  if (status === 'Hoàn Trả/Hủy') return 'bg-rose-100 text-rose-700';
  return 'bg-gray-100 text-gray-700';
}

function getDeliveryColor(delivery: string): string {
  if (delivery === 'Đã Giao') return 'bg-emerald-100 text-emerald-700';
  if (delivery === 'Đang Giao') return 'bg-amber-100 text-amber-700';
  return 'bg-rose-100 text-rose-700';
}

export function AdminOrders() {
  return (
    <>
      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#123f36]">Quản lý Đơn hàng</h1>
            <p className="text-sm text-[#63837b]">Theo dõi và quản lý tất cả các đơn hàng trong hệ thống.</p>
          </div>
          <button type="button" className="rounded-xl bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#227861]">
            + Tạo đơn hàng mới
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ordersMetrics.map((card) => (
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

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1f6053]">Danh sách đơn hàng</h2>
          <div className="flex gap-2">
            <input type="text" placeholder="Tìm mã đơn hàng..." className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm" />
            <button type="button" className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm text-[#3a665d]">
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
                <th className="px-2 py-3">Ngày Đặt</th>
                <th className="px-2 py-3">Tổng Tiền</th>
                <th className="px-2 py-3">Trạng Thái</th>
                <th className="px-2 py-3">Giao Hàng</th>
                <th className="px-2 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {ordersList.map((order) => (
                <tr key={order.id} className="border-b border-[#edf6f3]">
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{order.id}</td>
                  <td className="px-2 py-3">{order.customer}</td>
                  <td className="px-2 py-3">{order.date}</td>
                  <td className="px-2 py-3 font-semibold">{order.amount}</td>
                  <td className="px-2 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusColor(order.status)}`}>{order.status}</span>
                  </td>
                  <td className="px-2 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getDeliveryColor(order.delivery)}`}>{order.delivery}</span>
                  </td>
                  <td className="px-2 py-3 text-center">
                    <button type="button" className="text-[#2a8f76] hover:text-[#227861]">
                      {order.action}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#e2f1ed] pt-4 text-sm text-[#7f9d95]">
          <span>Hiển thị 1 - 5 / 284 đơn hàng</span>
          <div className="flex gap-1">
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              ←
            </button>
            <button type="button" className="rounded bg-[#1f775f] px-2 py-1 text-white">
              1
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              2
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              3
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              287
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
