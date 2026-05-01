"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { SiteShell } from '@/components/user/SiteShell';
import { useAppStore } from '@/store/store';
import { useAuth } from '@/hooks/useAuth';

export default function CheckoutPage() {
  const cartItems = useAppStore((s) => s.cartItems);
  const clearCart = useAppStore((s) => s.clearCart);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [checkoutSingle, setCheckoutSingle] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const orderPlacedRef = useRef(false);

  const subtotal = checkoutSingle
    ? (checkoutSingle.price || 0) * (checkoutSingle.quantity || 1)
    : cartItems.reduce((t, i) => t + (i.price || 0) * (i.quantity || 1), 0);
  const shipping = subtotal > 0 ? 30000 : 0;
  const total = subtotal + shipping;

  useEffect(() => {
    if (!user) return;

    setName((current) => current || user.name || '');
    setPhone((current) => current || user.phone || '');
    setEmail((current) => current || user.email || '');
    setAddress((current) => current || user.address || '');
  }, [user]);

  const placeOrder = async () => {
    if (!isAuthenticated || !user) {
      setError('Vui lòng đăng nhập để đặt hàng');
      return;
    }

    // Validate form
    if (!name || !phone || !email || !address) {
      setError('Vui lòng điền đầy đủ thông tin giao hàng');
      return;
    }

    const items = checkoutSingle ? [checkoutSingle] : cartItems;
    if (items.length === 0) {
      setError('Giỏ hàng trống');
      return;
    }

    const customerId = user.id;

    const orderItems = items.map((item) => ({
      productId: item.id || item.productId,
      productName: item.name || item.productName,
      quantity: item.quantity,
      unitPrice: item.price || item.unitPrice,
      lineTotal: (item.price || item.unitPrice) * item.quantity,
      discount: 0,
      image: item.image,
    }));

    const orderPayload = {
      customerId,
      fullName: name,
      phone,
      email,
      address,
      items: orderItems,
      totalAmount: total,
      paymentMethod: 'COD',
      paymentStatus: 'unpaid',
      note: '',
    };

    try {
      setIsLoading(true);
      setError('');

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderPayload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create order');
      }

      const result = await response.json();
      const createdOrder = result.data;

      // Store order in sessionStorage for success page
      try {
        sessionStorage.setItem('lastOrder', JSON.stringify({
          id: createdOrder.id,
          code: createdOrder.code,
          name,
          phone,
          email,
          address,
          items: createdOrder.items,
          subtotal,
          shipping,
          total,
          status: createdOrder.status,
          createdAt: createdOrder.createdAt,
        }));
      } catch (e) {
        // ignore
      }

      // if this was a single-item quick checkout, don't touch the cart
      if (!checkoutSingle) clearCart();
      // mark placed so cleanup doesn't delete the checkoutSingle record before viewing success
      orderPlacedRef.current = true;
      try { sessionStorage.removeItem('checkoutSingle'); } catch (e) {}

      router.push('/order-success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Có lỗi xảy ra khi đặt hàng';
      setError(message);
      console.error('Order placement error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // load single-item checkout if present
    try {
      const raw = sessionStorage.getItem('checkoutSingle');
      if (raw) setCheckoutSingle(JSON.parse(raw));
    } catch (e) {
      // ignore
    }

    return () => {
      // if user leaves checkout without placing order, clear transient single checkout
      if (!orderPlacedRef.current) {
        try { sessionStorage.removeItem('checkoutSingle'); } catch (e) {}
      }
    };
  }, []);

  return (
    <SiteShell>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-2xl font-bold text-neutral-900">Thông tin giao hàng</h1>
        {!isLoading && !isAuthenticated && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
            Vui lòng đăng nhập để đặt hàng. Thông tin tài khoản sẽ tự điền sau khi đăng nhập.
          </div>
        )}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}
              <div className="grid gap-4">
                <label className="text-sm font-semibold">Họ và tên</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="rounded-md border px-3 py-2" placeholder="Nhập họ và tên" disabled={isLoading} />

                <label className="text-sm font-semibold">Số điện thoại</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-md border px-3 py-2" placeholder="Nhập số điện thoại" disabled={isLoading} />

                <label className="text-sm font-semibold">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-md border px-3 py-2" placeholder="Nhập email" disabled={isLoading} />

                <label className="text-sm font-semibold">Địa chỉ</label>
                <input value={address} onChange={(e) => setAddress(e.target.value)} className="rounded-md border px-3 py-2" placeholder="Nhập địa chỉ giao hàng" disabled={isLoading} />

                <div className="mt-4">
                  <p className="mb-2 text-sm font-semibold">Phương thức vận chuyển</p>
                  <div className="space-y-2">
                    <label className="inline-flex items-center gap-3">
                      <input type="radio" name="ship" defaultChecked disabled={isLoading} />
                      <span>Giao hàng tiêu chuẩn (2-3 ngày)</span>
                    </label>
                    <label className="inline-flex items-center gap-3">
                      <input type="radio" name="ship" disabled={isLoading} />
                      <span>Giao hàng hỏa tốc (1 ngày)</span>
                    </label>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-2 text-sm font-semibold">Phương thức thanh toán</p>
                  <div className="space-y-2">
                    <label className="inline-flex items-center gap-3">
                      <input type="radio" name="pay" defaultChecked disabled={isLoading} />
                      <span>Thanh toán khi nhận hàng (COD)</span>
                    </label>
                    <label className="inline-flex items-center gap-3">
                      <input type="radio" name="pay" disabled={isLoading} />
                      <span>Chuyển khoản ngân hàng</span>
                    </label>
                  </div>
                </div>

                <div className="mt-6">
                  <button 
                    onClick={placeOrder} 
                    disabled={isLoading || !isAuthenticated}
                    className={`w-full rounded-full px-6 py-3 text-white font-semibold transition ${
                      isLoading || !isAuthenticated
                        ? 'bg-green-400 cursor-not-allowed opacity-75' 
                        : 'bg-green-700 hover:bg-green-800'
                    }`}
                  >
                    {isLoading ? 'Đang xử lý...' : !isAuthenticated ? 'Vui lòng đăng nhập' : 'Đặt hàng ngay'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <aside>
            <div className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold">Tóm tắt đơn hàng</h3>
              <div className="space-y-4">
                {checkoutSingle ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img src={checkoutSingle.image} alt={checkoutSingle.name} className="h-12 w-12 rounded object-cover" />
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-neutral-900">{checkoutSingle.name}</div>
                        <div className="text-xs text-neutral-500">{(checkoutSingle.price || 0).toLocaleString('vi-VN')}đ x {checkoutSingle.quantity}</div>
                      </div>
                      <div className="text-sm font-bold text-neutral-900">{(((checkoutSingle.price || 0) * (checkoutSingle.quantity || 1))).toLocaleString('vi-VN')}đ</div>
                    </div>
                  </div>
                ) : cartItems.length === 0 ? (
                  <p className="text-sm text-neutral-500">Giỏ hàng trống.</p>
                ) : (
                  <div className="space-y-3">
                    {cartItems.map((it, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <img src={it.image} alt={it.name} className="h-12 w-12 rounded object-cover" />
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-neutral-900">{it.name}</div>
                          <div className="text-xs text-neutral-500">{(it.price || 0).toLocaleString('vi-VN')}đ x {it.quantity}</div>
                        </div>
                        <div className="text-sm font-bold text-neutral-900">{((it.price || 0) * (it.quantity || 1)).toLocaleString('vi-VN')}đ</div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t pt-4">
                  <div className="flex justify-between text-sm text-neutral-600"> <span>Tạm tính</span> <span>{subtotal.toLocaleString('vi-VN')}đ</span></div>
                  <div className="flex justify-between text-sm text-neutral-600 mt-1"> <span>Phí vận chuyển</span> <span>{shipping.toLocaleString('vi-VN')}đ</span></div>
                  <div className="flex justify-between text-lg font-bold mt-4"> <span>Tổng cộng</span> <span>{total.toLocaleString('vi-VN')}đ</span></div>
                </div>

                <div>
                  <Link
                    href="/products"
                    onClick={() => { try { sessionStorage.removeItem('checkoutSingle'); } catch (e) {} }}
                    className="mt-3 inline-block w-full rounded-full border border-neutral-300 px-4 py-2 text-center text-sm"
                  >
                    Tiếp tục mua sắm
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </SiteShell>
  );
}
