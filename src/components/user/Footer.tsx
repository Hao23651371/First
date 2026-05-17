import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#e8ddc7] bg-[linear-gradient(180deg,#17321f_0%,#11212b_100%)] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-black">Fresh Fruit</h3>
              <p className="mt-2 max-w-sm text-sm text-white/72">
                Trái cây tươi tuyển chọn, giao diện sáng sủa, giàu cảm hứng và
                luôn sẵn sàng cho những ưu đãi mỗi ngày.
              </p>
            </div>
            <div className="space-y-2 text-sm text-white/72">
              <p>Hotline: 1900 123 456</p>
              <p>Email: hello@freshfruit.vn</p>
              <p>
                Địa chỉ: 12 Nguyễn Văn Bảo, Hạnh Thông, Hồ Chí Minh 700000, Việt
                Nam
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Liên kết</h4>
            <ul className="space-y-3 text-sm text-white/72">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-white">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link
                  href="/promotions"
                  className="transition hover:text-white"
                >
                  Khuyến mãi
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-white">
                  Cẩm nang trái cây
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Hỗ trợ</h4>
            <ul className="space-y-3 text-sm text-white/72">
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Câu hỏi thường gặp
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Chính sách vận chuyển
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Chính sách đổi trả
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Điều khoản sử dụng
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Kết nối</h4>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-white/15"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 22v-7h2.4l.4-3h-2.8V9.4c0-.9.3-1.5 1.6-1.5h1.4V5.2c-.8-.1-1.8-.2-2.7-.2-2.7 0-4.4 1.6-4.4 4.6V12H7v3h2.4v7h4.1Z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-white/15"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="4" y="4" width="16" height="16" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17"
                    cy="7"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
            </div>

            <div className="rounded-[22px] border border-white/10 bg-white/8 p-4 text-sm text-white/75">
              <p className="font-semibold text-white">Nhận tin khuyến mãi</p>
              <p className="mt-1">
                Cập nhật ưu đãi trái cây tươi, voucher mới và combo theo mùa.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/55">
          © 2026 Fresh Fruit. Tất cả quyền được bảo lưu.
        </div>
      </div>
    </footer>
  );
}
