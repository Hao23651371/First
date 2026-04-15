export function Footer() {
  return (
    <footer className="mt-16 border-t bg-[#edf5ee] text-slate-800">
      <div className="mx-auto max-w-7xl px-8 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-xl font-bold">Fresh Fruit</h3>
            <p className="max-w-sm text-sm text-slate-600">
              Trái cây tươi ngon, giao diện rõ ràng và sẵn sàng mở rộng cho các module tiếp theo.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>Trang chủ</li>
              <li>Sản phẩm</li>
              <li>Đăng nhập</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Newsletter</h4>
            <div className="flex overflow-hidden rounded-full bg-white shadow-sm">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="min-w-0 flex-1 px-4 py-3 text-sm outline-none"
              />
              <button className="bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          © Copyright 2026 Fresh Fruit. All rights reserved.
        </div>
      </div>
    </footer>
  );
}