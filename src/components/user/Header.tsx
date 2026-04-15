"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartCount } from '@/store/hooks';

const NAV_ITEMS = [
  { href: '/', label: 'Trang chủ' },
  { href: '/blog', label: 'Cẩm nang' },
  { href: '/products', label: 'Sản phẩm' },
  { href: '/promotions', label: 'Khuyến mãi' },
  { href: '/contact', label: 'Liên hệ' },
];

export function Header() {
  const pathname = usePathname();
  const cartCount = useCartCount();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }

    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="border-b border-neutral-200 bg-neutral-100 px-4 py-1 text-xs text-neutral-500 md:px-6 lg:px-8">
        Trang chủ
      </div>
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <h1 className="text-4xl font-semibold leading-none text-green-700">Fresh Fruit</h1>
          <nav className="hidden items-center gap-8 text-xl font-medium text-neutral-800 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={active ? 'text-green-700' : 'transition-colors hover:text-green-700'}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <div className="relative hidden md:block">
            <input
              type="search"
              placeholder="Search"
              className="h-11 w-72 rounded-full border border-neutral-300 bg-neutral-50 pl-5 pr-12 text-base text-neutral-700 outline-none transition focus:border-green-600"
              aria-label="Search"
            />
            <svg
              className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </div>

          <Link
            href="/login"
            aria-label="Tài khoản"
            className="grid h-10 w-10 place-items-center rounded-full bg-orange-500 text-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c1.8-3.2 4.4-4.8 8-4.8s6.2 1.6 8 4.8" />
            </svg>
          </Link>

          <Link href="/products" aria-label="Giỏ hàng" className="relative text-neutral-600 transition hover:text-neutral-900">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="9" cy="20" r="1.6" />
              <circle cx="18" cy="20" r="1.6" />
              <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 8H7" />
            </svg>
            <span className="absolute -right-2 -top-1 grid h-5 w-5 place-items-center rounded-full bg-green-600 text-xs font-semibold text-white">
              {cartCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}