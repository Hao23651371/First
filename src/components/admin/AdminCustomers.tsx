const customersList = [
  {
    id: '1',
    avatar: '👩',
    name: 'Nguyễn Thị Thay',
    email: 'thuy.ng@usedemail.com',
    orders: 42,
    spending: '12.450.000đ',
  },
  {
    id: '2',
    avatar: '👨',
    name: 'Trần Quốc Huy',
    email: 'huy.tran@email.com',
    orders: 15,
    spending: '8.820.000đ',
  },
  {
    id: '3',
    avatar: '👩',
    name: 'Lê Thị Lan Anh',
    email: 'lana.le@email.com',
    orders: 8,
    spending: '2.140.000đ',
  },
  {
    id: '4',
    avatar: '👨',
    name: 'Phạm Minh Anh',
    email: 'anh.pham@email.com',
    orders: 56,
    spending: '22.100.000đ',
  },
] as const;

export function AdminCustomers() {
  return (
    <>
      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#123f36]">Quản lý Khách hàng</h1>
            <p className="text-sm text-[#63837b]">Theo dõi và quản lý thông tin khách hàng và tương tác với họ.</p>
          </div>
          <button type="button" className="rounded-xl bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#227861]">
            + Thêm khách hàng
          </button>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1f6053]">Quản lý Khách hàng</h2>
          <input type="text" placeholder="Tìm kiếm khách hàng..." className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm" />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Khách Hàng</th>
                <th className="px-2 py-3">Email</th>
                <th className="px-2 py-3">Thứng Đơn Hàng</th>
                <th className="px-2 py-3">Thứng Chi Tiêu</th>
                <th className="px-2 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {customersList.map((customer) => (
                <tr key={customer.id} className="border-b border-[#edf6f3]">
                  <td className="px-2 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{customer.avatar}</span>
                      <span className="font-semibold text-[#1f6658]">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-2 py-3">{customer.email}</td>
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{customer.orders} đơn</td>
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{customer.spending}</td>
                  <td className="px-2 py-3 text-center">
                    <button type="button" className="text-[#2a8f76] hover:text-[#227861]">
                      ···
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#e2f1ed] pt-4 text-sm text-[#7f9d95]">
          <span>Hiển thị 1 - 10 trong số 12.482 khách hàng</span>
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
              124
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
