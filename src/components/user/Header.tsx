import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b bg-white px-8 py-4">
      <div className="flex items-center gap-8">
        <h1 className="text-2xl font-bold text-green-600">Fresh Fruit</h1>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          <Link href="/">Trang chủ</Link>
          <Link href="/products">Sản phẩm</Link>
          <Link href="/login">Đăng nhập</Link>
        </nav>
      </div>
    </header>
  );
}