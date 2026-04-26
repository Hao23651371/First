"use client";

import Image from 'next/image';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';
import { useAppStore } from '@/store/store';

export default function CartPage() {
  const cartItems = useAppStore((state) => state.cartItems);
  const clearCart = useAppStore((state) => state.clearCart);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * (item.quantity ?? 1), 0);

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-neutral-800">Giỏ hàng</h1>
          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:border-neutral-400 hover:bg-neutral-100"
            >
              Xoa gio
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
            <p className="text-base text-neutral-600">Giỏ hàng của bạn đang trống.</p>
            <Link href="/products" className="mt-4 inline-flex rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700">
              Xem san pham
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="space-y-3">
              {cartItems.map((item, index) => (
                <article
                  key={`${item.id}-${item.source}-${index}`}
                  className="grid grid-cols-[84px_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm"
                >
                  <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-neutral-100">
                    <Image src={item.image} alt={item.name} fill unoptimized sizes="80px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-neutral-800">{item.name}</p>
                    <p className="text-sm text-neutral-500">Nguon: {item.source}</p>
                    {item.quantity && item.quantity > 1 && <p className="text-sm text-neutral-500">So luong: {item.quantity}</p>}
                  </div>
                  <p className="text-base font-bold text-green-700">{(item.price * (item.quantity ?? 1)).toLocaleString('vi-VN')}đ</p>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <h2 className="text-lg font-semibold text-neutral-800">Tong don hang</h2>
              <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-3 text-sm text-neutral-600">
                <span>So mat hang</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-base font-semibold text-neutral-800">
                <span>Tam tinh</span>
                <span>{cartTotal.toLocaleString('vi-VN')}đ</span>
              </div>
              <button className="mt-4 w-full rounded-full bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700">
                Tien hanh thanh toan
              </button>
            </aside>
          </div>
        )}
      </div>
    </SiteShell>
  );
}
