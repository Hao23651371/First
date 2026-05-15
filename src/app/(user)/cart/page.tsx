'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SiteShell } from '@/components/user/SiteShell';
import { useAppStore } from '@/store/store';
import type { CartSource } from '@/data/gio-hang/du-lieu-gio-hang';

const SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Giao hàng tiêu chuẩn', price: 30000, days: '3-5' },
  { id: 'express', label: 'Giao hàng nhanh', price: 50000, days: '1-2' },
  {
    id: 'free',
    label: 'Miễn phí (từ 200.000đ)',
    price: 0,
    days: '5-7',
    minOrder: 200000,
  },
];

export default function CartPage() {
  const cartItems = useAppStore((state) => state.cartItems);
  const clearCart = useAppStore((state) => state.clearCart);
  const removeItem = useAppStore((state) => state.removeItem);
  const updateItemQuantity = useAppStore((state) => state.updateItemQuantity);

  const [couponCode, setCouponCode] = useState('');
  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const cartSubtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  const shippingCost =
    SHIPPING_OPTIONS.find((s) => s.id === selectedShipping)?.price || 0;
  const discountAmount = 0; // TODO: Implement coupon logic
  const cartTotal = cartSubtotal + shippingCost - discountAmount;

  const handleQuantityChange = (
    id: string,
    source: CartSource,
    newQuantity: number
  ) => {
    if (newQuantity < 1) {
      removeItem(id, source);
    } else {
      updateItemQuantity(id, source, newQuantity);
    }
  };

  const handleApplyCoupon = () => {
    if (couponCode.trim()) {
      alert(`Áp dụng mã: ${couponCode}`);
      setCouponCode('');
    }
  };

  if (cartItems.length === 0) {
    return (
      <SiteShell>
        <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
            <div className="mb-4 flex justify-center">
              <svg
                className="h-16 w-16 text-neutral-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9m10 0l2 9m-12-9h12M9 6h6"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-neutral-800">
              Giỏ hàng trống
            </h2>
            <p className="mt-2 text-neutral-600">
              Khám phá những trái cây tươi ngon và thêm vào giỏ của bạn.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-600 px-8 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              <span>Tiếp tục mua sắm</span>
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">
              Giỏ hàng của bạn
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              {cartItems.length} mặt hàng • Tổng {totalQuantity} sản phẩm
            </p>
          </div>
          {cartItems.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
            >
              Xóa tất cả
            </button>
          )}
        </div>

        {/* Clear Confirmation Modal */}
        {showClearConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl">
              <h3 className="mb-2 text-lg font-bold text-neutral-900">
                Xác nhận xóa giỏ hàng
              </h3>
              <p className="mb-6 text-sm text-neutral-600">
                Bạn chắc chắn muốn xóa tất cả {cartItems.length} mặt hàng khỏi
                giỏ hàng?
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="flex-1 rounded-lg border border-neutral-300 px-4 py-2.5 font-semibold text-neutral-700 transition hover:bg-neutral-100"
                >
                  Hủy
                </button>
                <button
                  onClick={() => {
                    clearCart();
                    setShowClearConfirm(false);
                  }}
                  className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 font-semibold text-white transition hover:bg-red-700"
                >
                  Xóa tất cả
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Cart Items List */}
            <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm overflow-hidden">
              <div className="hidden md:grid grid-cols-[100px_1fr_120px_100px_60px] gap-4 border-b border-neutral-200 bg-neutral-50 px-6 py-3 text-xs font-semibold text-neutral-600 uppercase tracking-wide">
                <span>Sản phẩm</span>
                <span>Chi tiết</span>
                <span>Đơn giá</span>
                <span>Số lượng</span>
                <span>Tổng</span>
              </div>
              <div className="divide-y divide-neutral-100">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.source}`}
                    className="grid md:grid-cols-[100px_1fr_120px_100px_60px] gap-4 items-center p-6 hover:bg-neutral-50 transition"
                  >
                    {/* Product Image */}
                    <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-neutral-100 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        unoptimized
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="min-w-0">
                      <p className="font-semibold text-neutral-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-sm text-neutral-500">{item.unit}</p>
                      {item.saleLabel && (
                        <span className="mt-1 inline-block rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">
                          {item.saleLabel}
                        </span>
                      )}
                    </div>

                    {/* Unit Price */}
                    <div className="text-right md:text-center">
                      <p className="text-sm text-neutral-600 line-through opacity-60">
                        {item.originalPrice?.toLocaleString('vi-VN')}đ
                      </p>
                      <p className="font-semibold text-neutral-900">
                        {item.price.toLocaleString('vi-VN')}đ
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            item.source,
                            item.quantity - 1
                          )
                        }
                        className="h-8 w-8 rounded border border-neutral-300 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-semibold text-neutral-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(
                            item.id,
                            item.source,
                            item.quantity + 1
                          )
                        }
                        className="h-8 w-8 rounded border border-neutral-300 text-sm font-semibold text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-900"
                      >
                        +
                      </button>
                    </div>

                    {/* Subtotal & Remove */}
                    <div className="space-y-2 text-right">
                      <p className="font-bold text-green-600">
                        {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                      </p>
                      <button
                        onClick={() => removeItem(item.id, item.source)}
                        className="text-xs font-semibold text-red-600 transition hover:text-red-700 underline"
                      >
                        Xoá
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Continue Shopping */}
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 transition hover:text-green-700"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Tiếp tục mua sắm
            </Link>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              {/* Order Summary Card */}
              <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm p-6">
                <h2 className="mb-4 text-lg font-bold text-neutral-900">
                  Tóm tắt đơn hàng
                </h2>

                {/* Cost Breakdown */}
                <div className="space-y-3 border-b border-neutral-200 pb-4 text-sm">
                  <div className="flex justify-between text-neutral-600">
                    <span>Tạm tính ({totalQuantity} sản phẩm)</span>
                    <span>{cartSubtotal.toLocaleString('vi-VN')}đ</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Phí vận chuyển</span>
                    <span
                      className={
                        shippingCost === 0 ? 'font-semibold text-green-600' : ''
                      }
                    >
                      {shippingCost === 0
                        ? 'Miễn phí'
                        : `+${shippingCost.toLocaleString('vi-VN')}đ`}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Giảm giá</span>
                      <span>-{discountAmount.toLocaleString('vi-VN')}đ</span>
                    </div>
                  )}
                </div>

                {/* Grand Total */}
                <div className="my-4 flex justify-between border-b border-neutral-200 pb-4">
                  <span className="font-semibold text-neutral-900">
                    Tổng cộng
                  </span>
                  <span className="text-2xl font-black text-green-600">
                    {cartTotal.toLocaleString('vi-VN')}đ
                  </span>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-green-600 to-green-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:from-green-700 hover:to-green-800 hover:shadow-md"
                >
                  Thanh toán ngay
                </Link>
              </div>

              {/* Shipping Options */}
              <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm p-6">
                <h3 className="mb-3 font-bold text-neutral-900">Giao hàng</h3>
                <div className="space-y-2">
                  {SHIPPING_OPTIONS.map((option) => {
                    const isAvailable =
                      option.minOrder === undefined ||
                      cartSubtotal >= option.minOrder;
                    return (
                      <label
                        key={option.id}
                        className={`flex items-start gap-3 rounded-lg p-3 cursor-pointer transition ${
                          isAvailable
                            ? 'hover:bg-neutral-50'
                            : 'opacity-50 cursor-not-allowed'
                        } ${selectedShipping === option.id ? 'bg-green-50 border border-green-200' : 'border border-neutral-200'}`}
                      >
                        <input
                          type="radio"
                          name="shipping"
                          value={option.id}
                          checked={selectedShipping === option.id}
                          onChange={() =>
                            isAvailable && setSelectedShipping(option.id)
                          }
                          disabled={!isAvailable}
                          className="mt-1"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-neutral-900 text-sm">
                            {option.label}
                          </p>
                          <p className="text-xs text-neutral-500">
                            {option.days} ngày
                          </p>
                          {!isAvailable && (
                            <p className="text-xs text-orange-600 mt-1">
                              Từ {option.minOrder?.toLocaleString('vi-VN')}đ
                            </p>
                          )}
                        </div>
                        <p
                          className={`font-semibold text-sm flex-shrink-0 ${option.price === 0 ? 'text-green-600' : 'text-neutral-900'}`}
                        >
                          {option.price === 0
                            ? 'Miễn phí'
                            : `+${option.price.toLocaleString('vi-VN')}đ`}
                        </p>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Coupon Code */}
              <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm p-6">
                <h3 className="mb-3 font-bold text-neutral-900">
                  Mã khuyến mãi
                </h3>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) =>
                      setCouponCode(e.target.value.toUpperCase())
                    }
                    placeholder="Nhập mã..."
                    className="flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm transition focus:border-green-600 focus:outline-none"
                  />
                  <button
                    onClick={handleApplyCoupon}
                    className="rounded-lg bg-neutral-100 px-4 py-2 font-semibold text-neutral-700 transition hover:bg-neutral-200"
                  >
                    Áp dụng
                  </button>
                </div>
              </div>

              {/* Security Badge */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 p-4 text-center">
                <svg
                  className="h-6 w-6 mx-auto text-blue-600 mb-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                <p className="text-xs font-semibold text-neutral-700">
                  Thanh toán an toàn với SSL 256-bit
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
