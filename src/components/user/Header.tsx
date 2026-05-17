'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/store/store';
import { useAuth } from '@/hooks/useAuth';

const NAV_ITEMS = [
  { href: '/', label: 'Trang chủ' },
  { href: '/blog', label: 'Cẩm nang' },
  { href: '/products', label: 'Sản phẩm' },
  { href: '/promotions', label: 'Khuyến mãi' },
  { href: '/contact', label: 'Liên hệ' },
];

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function formatCartItemName(name: string): string {
  if (!name) {
    return name;
  }

  // Keep names that already contain Vietnamese accents unchanged.
  if (/[\u00C0-\u024F\u1E00-\u1EFF]/.test(name)) {
    return name;
  }

  const normalized = normalizeText(name);

  const phraseMap: Array<{ pattern: RegExp; replacement: string }> = [
    { pattern: /\btao\b/g, replacement: 'Táo' },
    { pattern: /\bcam\b/g, replacement: 'Cam' },
    { pattern: /\bchuoi\b/g, replacement: 'Chuối' },
    { pattern: /\bxoai\b/g, replacement: 'Xoài' },
    { pattern: /\bnho\b/g, replacement: 'Nho' },
    { pattern: /\bdua\b/g, replacement: 'Dứa' },
    { pattern: /\bviet\s+quat\b/g, replacement: 'Việt quất' },
    { pattern: /\bdau\s+tay\b/g, replacement: 'Dâu tây' },
    { pattern: /\bthanh\s+long\b/g, replacement: 'Thanh long' },
    { pattern: /\ble\b/g, replacement: 'Lê' },
    { pattern: /\bkiwi\b/g, replacement: 'Kiwi' },
    { pattern: /\bkhong\s+hat\b/g, replacement: 'không hạt' },
    { pattern: /\bda\s+lat\b/g, replacement: 'Đà Lạt' },
    { pattern: /\bhan\s+quoc\b/g, replacement: 'Hàn Quốc' },
    { pattern: /\bmy\b/g, replacement: 'Mỹ' },
    { pattern: /\buc\b/g, replacement: 'Úc' },
  ];

  let formatted = normalized;
  phraseMap.forEach(({ pattern, replacement }) => {
    formatted = formatted.replace(pattern, replacement);
  });

  return formatted
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      /[A-ZÀ-Ỵ]/.test(word[0])
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ');
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const cartCount = useAppStore((state) => state.cartCount);
  const cartItems = useAppStore((state) => state.cartItems);
  const wishlistItems = useAppStore((state) => state.wishlistItems);
  const setProductSearchTerm = useAppStore(
    (state) => state.setProductSearchTerm
  );
  const updateItemQuantity = useAppStore((state) => state.updateItemQuantity);
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const cartPreviewItems = cartItems.slice(0, 3);
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }

    return pathname.startsWith(href);
  };

  const handleNavToProducts = () => {
    setProductSearchTerm('');
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedQuery = searchQuery.trim();
    setProductSearchTerm(trimmedQuery);
    const nextHref = trimmedQuery
      ? `/products?search=${encodeURIComponent(trimmedQuery)}`
      : '/products';

    router.push(nextHref);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(135deg,#ffcb57_0%,#ff8d2a_100%)] shadow-[0_10px_20px_rgba(255,141,42,0.18)]">
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12.5" r="6.5" />
                <path d="M12 6c1.6-2.4 3.8-3.7 6.5-3.9-.4 2.8-1.8 4.9-4.4 6.4" />
                <path d="M10.5 9.2c1.5 1.4 3.8 2.3 6.8 2.7" />
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-4xl font-black tracking-tight text-green-700">
                Fresh Fruit
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-neutral-400">
                Trái cây tươi
              </span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 text-xl font-medium text-neutral-800 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={
                    item.href === '/products' ? handleNavToProducts : undefined
                  }
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'text-green-700'
                      : 'transition-colors hover:text-green-700'
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <form
            className="relative hidden md:block"
            onSubmit={handleSearchSubmit}
          >
            <input
              type="search"
              placeholder="Tìm kiếm sản phẩm..."
              className="h-11 w-72 rounded-full border border-neutral-300 bg-neutral-50 pl-5 pr-12 text-base text-neutral-700 outline-none transition focus:border-green-600"
              aria-label="Search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-neutral-400 transition hover:bg-green-50 hover:text-green-700"
              aria-label="Tìm kiếm"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </form>
          {/* Auth / Account area - placed outside the search box to avoid overlap */}
          {isLoading ? (
            <div
              className="ml-2 h-10 w-28 animate-pulse rounded-full bg-neutral-200"
              aria-hidden
            />
          ) : isAuthenticated ? (
            <Link
              href="/account"
              aria-label={user?.name ?? 'Tài khoản'}
              className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-orange-500 text-white"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.8-3.2 4.4-4.8 8-4.8s6.2 1.6 8 4.8" />
              </svg>
            </Link>
          ) : (
            <Link
              href="/login"
              className="ml-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700 transition hover:border-green-300 hover:bg-green-100"
            >
              Đăng nhập/Đăng ký
            </Link>
          )}

          {/* Wishlist icon */}
          <Link
            href="/wishlist"
            aria-label={`Yêu thích (${wishlistItems.length})`}
            className="relative block text-neutral-600 transition hover:text-red-500"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill={wishlistItems.length > 0 ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlistItems.length > 0 && (
              <span className="absolute -right-2 -top-1 grid h-5 w-5 place-items-center rounded-full bg-red-500 text-xs font-semibold text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setIsCartOpen(true)}
            onMouseLeave={() => setIsCartOpen(false)}
          >
            <Link
              href="/cart"
              aria-label="Giỏ hàng"
              className="relative block text-neutral-600 transition hover:text-neutral-900"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="9" cy="20" r="1.6" />
                <circle cx="18" cy="20" r="1.6" />
                <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 8H7" />
              </svg>
              <span className="absolute -right-2 -top-1 grid h-5 w-5 place-items-center rounded-full bg-green-600 text-xs font-semibold text-white">
                {cartCount}
              </span>
            </Link>

            {cartItems.length > 0 && isCartOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-[320px] rounded-2xl border border-[#dce8d6] bg-[#f2f8ef]/95 p-3 shadow-[0_18px_38px_rgba(32,90,45,0.22)]">
                <p className="mb-2 text-xs font-semibold text-neutral-700">
                  Giỏ hàng của bạn ({cartItems.length} mặt hàng)
                </p>

                <div className="max-h-64 space-y-2 overflow-y-auto">
                  {cartPreviewItems.map((item) => {
                    const displayName = formatCartItemName(item.name);

                    return (
                      <div
                        key={`${item.id}-${item.source}`}
                        className="flex items-center gap-2 rounded-lg bg-white/85 px-2 py-1.5"
                      >
                        <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-full border border-[#d5e4ce] bg-white">
                          <Image
                            src={item.image}
                            alt={displayName}
                            fill
                            unoptimized
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="line-clamp-1 text-xs font-medium text-neutral-800">
                            {displayName}
                          </p>
                          <p className="text-xs text-neutral-600">
                            {item.price.toLocaleString('vi-VN')}đ
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              updateItemQuantity(
                                item.id,
                                item.source,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            className="flex h-6 w-6 items-center justify-center rounded border border-neutral-300 text-xs text-neutral-700 hover:bg-neutral-100"
                            aria-label="Giảm số lượng"
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-xs font-semibold text-neutral-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateItemQuantity(
                                item.id,
                                item.source,
                                item.quantity + 1
                              )
                            }
                            className="flex h-6 w-6 items-center justify-center rounded border border-neutral-300 text-xs text-neutral-700 hover:bg-neutral-100"
                            aria-label="Tăng số lượng"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2 flex items-center justify-between rounded-lg bg-white/80 px-2 py-1.5 text-sm font-semibold text-neutral-800">
                  <span>Tạm tính:</span>
                  <span>{cartTotal.toLocaleString('vi-VN')}đ</span>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Link
                    href="/cart"
                    className="rounded-full bg-[#9fc08f] px-3 py-1.5 text-center text-xs font-semibold text-[#204d2f] transition hover:bg-[#90b47f]"
                  >
                    Xem giỏ hàng
                  </Link>
                  <Link
                    href="/cart"
                    className="rounded-full bg-[#5ea964] px-3 py-1.5 text-center text-xs font-semibold text-white transition hover:bg-[#4f9b56]"
                  >
                    Thanh toán
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
