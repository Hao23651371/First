'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/store/store';
import { SiteShell } from '@/components/user/SiteShell';
import { useToast } from '@/components/ui/Toast';
import { taoDuLieuCartTrangSanPham } from '@/data/gio-hang/san-pham/du-lieu-cart-trang-san-pham';

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function WishlistPage() {
  const wishlistItems = useAppStore((s) => s.wishlistItems);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const addSanPhamItem = useAppStore((s) => s.addSanPhamItem);
  const { showToast } = useToast();

  const handleRemove = (id: string) => {
    const item = wishlistItems.find((w) => w.id === id);
    toggleWishlist(item!);
    showToast('Đã xóa khỏi danh sách yêu thích', 'info');
  };

  const handleAddToCart = (item: (typeof wishlistItems)[number]) => {
    const cartItem = taoDuLieuCartTrangSanPham(
      {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        unit: item.unit,
      },
      1
    );
    addSanPhamItem(cartItem);
    showToast(`Đã thêm "${item.name}" vào giỏ hàng`, 'success');
  };

  return (
    <SiteShell>
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-black text-neutral-900">
            Yêu thích của tôi
            {wishlistItems.length > 0 && (
              <span className="ml-3 rounded-full bg-red-100 px-3 py-1 text-base font-semibold text-red-600">
                {wishlistItems.length}
              </span>
            )}
          </h1>
          <Link
            href="/products"
            className="text-sm font-semibold text-green-700 hover:text-green-800"
          >
            ← Tiếp tục mua sắm
          </Link>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-neutral-200 bg-white py-20 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-50">
              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-red-400"
                fill="currentColor"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-neutral-700">
              Chưa có sản phẩm yêu thích
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Nhấn biểu tượng ❤ trên sản phẩm để lưu vào đây.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-full bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Khám phá sản phẩm
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {wishlistItems.map((item) => {
              const slug = item.slug || item.id || slugify(item.name);
              return (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition hover:border-green-300 hover:shadow-md"
                >
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow transition hover:bg-red-50"
                    aria-label="Xóa khỏi yêu thích"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-red-500"
                      fill="currentColor"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>

                  <Link href={`/products/${slug}`}>
                    <div className="relative h-48 w-full overflow-hidden bg-neutral-50">
                      <Image
                        src={
                          item.image ||
                          'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?w=400'
                        }
                        alt={item.name}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-cover transition group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  <div className="p-4">
                    <Link href={`/products/${slug}`}>
                      <h3 className="line-clamp-2 font-semibold text-neutral-900 transition group-hover:text-green-700">
                        {item.name}
                      </h3>
                    </Link>
                    {item.origin && (
                      <p className="mt-1 text-xs text-neutral-500">
                        Xuất xứ: {item.origin}
                      </p>
                    )}
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-lg font-black text-green-700">
                        {item.price.toLocaleString('vi-VN')}đ
                        {item.unit && (
                          <span className="ml-1 text-xs font-normal text-neutral-500">
                            /{item.unit}
                          </span>
                        )}
                      </p>
                    </div>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="mt-3 w-full rounded-full bg-green-700 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      Thêm vào giỏ
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
