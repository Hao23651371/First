/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { SiteShell } from '@/components/user/SiteShell';

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();

  const vnpayStatus = searchParams.get('vnpay'); // 'success' | 'failed' | null
  const vnpayCode = searchParams.get('code');
  const vnpayReason = searchParams.get('reason');

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('lastOrder');
      if (raw) {
        const parsed = JSON.parse(raw);
        // Nếu VNPay thành công, cập nhật status hiển thị
        if (vnpayStatus === 'success') {
          parsed.status = 'confirmed';
          parsed.paymentStatus = 'paid';
        }
        setOrder(parsed);
      }
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [vnpayStatus]);

  const getStatusBadge = (status: string) => {
    const statusMap: Record<
      string,
      { bg: string; text: string; label: string }
    > = {
      pending: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        label: '⏳ Chờ xác nhận',
      },
      confirmed: {
        bg: 'bg-emerald-100',
        text: 'text-emerald-800',
        label: '✅ Đã xác nhận',
      },
      shipping: {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        label: '📦 Đang giao',
      },
      completed: {
        bg: 'bg-green-100',
        text: 'text-green-800',
        label: '✓ Đã giao',
      },
      cancelled: {
        bg: 'bg-red-100',
        text: 'text-red-800',
        label: '✕ Đã hủy',
      },
    };
    return statusMap[status] || statusMap.pending;
  };

  const statusDisplay = getStatusBadge(order?.status || 'pending');

  return (
    <SiteShell>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center">
          {vnpayStatus === 'failed' ? (
            <>
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-red-100 text-3xl text-red-600 flex items-center justify-center">
                ✕
              </div>
              <h1 className="text-2xl font-bold text-neutral-900">
                Thanh toán VNPay thất bại
              </h1>
              <p className="mt-2 text-neutral-600">
                {vnpayReason === 'invalid'
                  ? 'Chữ ký không hợp lệ, vui lòng thử lại.'
                  : 'Giao dịch bị hủy hoặc có lỗi xảy ra. Đơn hàng vẫn được tạo, bạn có thể thanh toán lại.'}
              </p>
              {vnpayCode && (
                <p className="mt-1 text-sm text-neutral-500">
                  Mã đơn hàng:{' '}
                  <span className="font-semibold">{vnpayCode}</span>
                </p>
              )}
            </>
          ) : (
            <>
              <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-emerald-100 text-3xl text-emerald-700 flex items-center justify-center">
                ✓
              </div>
              <h1 className="text-2xl font-bold text-neutral-900">
                {vnpayStatus === 'success'
                  ? 'Thanh toán VNPay thành công!'
                  : 'Đặt hàng thành công!'}
              </h1>
              <p className="mt-2 text-neutral-600">
                {vnpayStatus === 'success'
                  ? 'Giao dịch đã được xác nhận. Đơn hàng của bạn đang được xử lý.'
                  : 'Cảm ơn bạn đã tin tưởng. Đơn hàng của bạn đang được chuẩn bị.'}
              </p>
            </>
          )}

          {!loading && order && (
            <div className="mt-6 rounded-lg border border-neutral-100 bg-emerald-50 p-6 text-left text-sm text-neutral-800">
              {/* Order Status and ID */}
              <div className="mb-4 pb-4 border-b border-neutral-200">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-xs font-semibold text-neutral-500">
                      MÃ ĐƠN HÀNG
                    </div>
                    <div className="text-lg font-bold text-neutral-900">
                      {order.code || order.id}
                    </div>
                  </div>
                  <div>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusDisplay.bg} ${statusDisplay.text}`}
                    >
                      {statusDisplay.label}
                    </span>
                  </div>
                </div>
                {order.createdAt && (
                  <div className="text-xs text-neutral-600">
                    Ngày đặt:{' '}
                    {new Date(order.createdAt).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="mb-2 font-semibold">Sản phẩm đã đặt</h3>
                  <ul className="space-y-2">
                    {order.items &&
                      order.items.map((it: any, idx: number) => (
                        <li key={idx} className="flex items-center gap-3">
                          <img
                            src={it.image}
                            alt={it.productName || it.name}
                            className="h-8 w-8 rounded object-cover"
                          />
                          <div className="flex-1">
                            <div className="font-semibold">
                              {it.productName || it.name}
                            </div>
                            <div className="text-xs text-neutral-600">
                              {(it.unitPrice || it.price || 0).toLocaleString(
                                'vi-VN'
                              )}
                              đ x {it.quantity}
                            </div>
                          </div>
                        </li>
                      ))}
                  </ul>
                </div>

                <div>
                  <h3 className="mb-2 font-semibold">Thông tin giao hàng</h3>
                  <div className="text-sm text-neutral-700">
                    <div>{order.fullName}</div>
                    <div className="text-neutral-600">
                      {order.phone} - {order.email}
                    </div>
                    <div className="mt-2 text-neutral-600">{order.address}</div>

                    <div className="mt-4 font-bold text-emerald-800 text-lg">
                      Tổng cộng: {(order.total || 0).toLocaleString('vi-VN')}đ
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Info */}
              <div className="mt-4 pt-4 border-t border-neutral-200">
                <p className="text-xs text-neutral-600">
                  {order.status === 'pending' &&
                    'Đơn hàng của bạn sẽ được xác nhận trong vài phút. Vui lòng chờ thông báo từ chúng tôi.'}
                  {order.status === 'confirmed' &&
                    'Đơn hàng đã được xác nhận! Chuẩn bị giao hàng.'}
                  {order.status === 'shipping' &&
                    'Đơn hàng đang trên đường giao đến bạn.'}
                  {order.status === 'completed' &&
                    'Cảm ơn bạn! Đơn hàng đã được giao thành công.'}
                </p>
              </div>
            </div>
          )}

          {!loading && !order && (
            <div className="mt-6 rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
              <p>
                Không tìm thấy thông tin đơn hàng. Vui lòng kiểm tra email hoặc
                tài khoản cá nhân của bạn.
              </p>
            </div>
          )}

          <div className="mt-6 flex gap-3 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-700 px-6 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              Tiếp tục mua sắm
            </Link>
            <Link
              href="/account"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Xem lịch sử đơn
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
