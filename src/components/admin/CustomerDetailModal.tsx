/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import { OrderInvoiceModal } from './OrderInvoiceModal';

interface CustomerDetailModalProps {
  isOpen: boolean;
  customer: any | null;
  onClose: () => void;
}

type CustomerActivity = {
  status?: string;
  name?: string;
  date?: string;
};

export function CustomerDetailModal({
  isOpen,
  customer,
  onClose,
}: CustomerDetailModalProps) {
  const [viewMode, setViewMode] = useState<'info' | 'orders'>('info');
  const [selectedOrderCode, setSelectedOrderCode] = useState<string | null>(
    null
  );
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [customerOrders, setCustomerOrders] = useState<any[]>([]);
  const customerId = customer?.id;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    let mounted = true;
    async function loadOrders() {
      if (!customerId) return;
      try {
        const res = await fetch(
          `/api/admin/customers/${encodeURIComponent(customerId)}/orders`
        );
        if (!res.ok) return;
        const payload = await res.json();
        if (mounted) setCustomerOrders(payload?.data ?? []);
      } catch (err) {
        console.error(err);
      }
    }

    if (isOpen && customerId) loadOrders();
    return () => {
      mounted = false;
    };
  }, [isOpen, customerId]);

  if (!isOpen || !customer) {
    return null;
  }

  const isOrderView = viewMode === 'orders';
  const customerAvatar =
    customer.avatar ?? customer.name?.charAt(0).toUpperCase() ?? '👤';
  const customerActivities: CustomerActivity[] = Array.isArray(
    customer.activities
  )
    ? customer.activities
    : [];
  const customerEmail = customer.email ?? 'Chưa cập nhật';
  const customerPhone = customer.phone ?? 'Chưa cập nhật';
  const customerAddress = customer.address ?? 'Chưa cập nhật';
  const selectedOrder =
    customerOrders.find((order) => order.code === selectedOrderCode) ??
    customerOrders[0] ??
    null;

  const getOrderStatusClass = (
    status: 'completed' | 'pending' | 'cancelled' | 'paid' | 'shipping' | string
  ) => {
    if (status === 'completed') return 'bg-emerald-100 text-emerald-700';
    if (status === 'pending') return 'bg-amber-100 text-amber-700';
    return 'bg-rose-100 text-rose-700';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <OrderInvoiceModal
        isOpen={isInvoiceModalOpen}
        order={selectedOrder}
        onClose={() => setIsInvoiceModalOpen(false)}
      />

      <div className="relative w-full max-w-md max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-xl">
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-white rounded-t-2xl p-6 border-b border-[#e2f1ed]">
          <h3 className="text-lg font-bold text-[#1f6658]">
            Thông tin chi tiết
          </h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setViewMode((current) => {
                  const nextMode = current === 'info' ? 'orders' : 'info';
                  if (nextMode === 'orders') {
                    setSelectedOrderCode(customerOrders[0]?.code ?? null);
                  }
                  return nextMode;
                });
              }}
              className="rounded-full border border-[#d7ebe6] px-3 py-1.5 text-xs font-semibold text-[#2a8f76] hover:bg-[#ecf6f4] transition-colors"
            >
              {isOrderView ? 'Xem thông tin khách' : 'Xem hóa đơn'}
            </button>
            <button
              onClick={onClose}
              className="text-2xl text-[#999] hover:text-[#333] transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {!isOrderView ? (
            <>
              {/* Avatar and Badge */}
              <div className="flex justify-center">
                <div className="relative">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#2a8f76] to-[#1f6658] text-5xl text-white">
                    {customerAvatar}
                  </div>
                  <div className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold">
                    ★
                  </div>
                </div>
              </div>

              {/* Name and Description */}
              <div className="text-center">
                <h2 className="text-lg font-bold text-[#1f6658]">
                  {customer.name}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#2a8f76]">
                  {customer.customerCode}
                </p>
                <p className="text-sm text-[#999]">Khách hàng trong hệ thống</p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 rounded-lg bg-[#f5f5f5] p-4">
                <div className="text-xs font-semibold uppercase text-[#7f9d95]">
                  Chi tiết liên hệ
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">✉️</span>
                    <div>
                      <p className="text-[#7f9d95]">Email</p>
                      <p className="font-semibold text-[#1f6658]">
                        {customerEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-lg">📱</span>
                    <div>
                      <p className="text-[#7f9d95]">Điện thoại</p>
                      <p className="font-semibold text-[#1f6658]">
                        {customerPhone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-lg">📍</span>
                    <div>
                      <p className="text-[#7f9d95]">Địa chỉ</p>
                      <p className="font-semibold text-[#1f6658]">
                        {customerAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activities */}
              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase text-[#7f9d95]">
                  Hoạt động gần đây
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-2">
                  {customerActivities.length > 0 ? (
                    customerActivities.map(
                      (activity: CustomerActivity, index: number) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 rounded-lg border border-[#e2f1ed] bg-white p-3 text-sm hover:bg-[#f9fdfb] transition-colors"
                        >
                          <div className="flex-shrink-0">
                            {activity.status === 'completed' ? (
                              <div className="h-2 w-2 rounded-full bg-green-500 mt-1.5"></div>
                            ) : (
                              <div className="h-2 w-2 rounded-full bg-gray-300 mt-1.5"></div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`font-medium ${activity.status === 'completed' ? 'text-[#1f6658]' : 'text-[#7f9d95]'}`}
                            >
                              {activity.name}
                            </p>
                            <p className="text-xs text-[#999]">
                              {activity.date}
                            </p>
                          </div>
                        </div>
                      )
                    )
                  ) : (
                    <div className="rounded-lg border border-dashed border-[#d7ebe6] bg-white p-3 text-sm text-[#7f9d95]">
                      Chưa có hoạt động gần đây để hiển thị.
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="rounded-lg bg-[#f5f5f5] p-4">
                <div className="text-xs font-semibold uppercase text-[#7f9d95]">
                  Lịch sử đơn hàng
                </div>
                <p className="mt-1 text-sm text-[#63837b]">
                  Chọn một hóa đơn để xem chi tiết trái cây và thông tin mua
                  hàng.
                </p>
              </div>

              <div className="grid gap-2">
                {customerOrders.map((order) => (
                  <button
                    key={order.code ?? order.id}
                    type="button"
                    onClick={() => setSelectedOrderCode(order.code)}
                    className={`rounded-xl border p-4 text-left transition-colors ${selectedOrder?.code === order.code ? 'border-[#2a8f76] bg-[#ecf6f4]' : 'border-[#e2f1ed] bg-white hover:bg-[#f9fdfb]'}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-[#1f6658]">
                          {order.code}
                        </p>
                        <p className="text-xs text-[#7f9d95]">
                          {order.createdAt}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${getOrderStatusClass(order.status)}`}
                      >
                        {order.status === 'completed'
                          ? 'Hoàn thành'
                          : order.status === 'pending'
                            ? 'Đang xử lý'
                            : order.status === 'paid'
                              ? 'Đã thanh toán'
                              : 'Đang giao'}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="text-[#7f9d95]">Tổng tiền</span>
                      <span className="font-semibold text-[#1f6658]">
                        {Number(order.total ?? 0).toLocaleString('vi-VN')}đ
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#d7ebe6] bg-[#f8fdfc] p-4">
                <div>
                  <p className="text-sm font-semibold text-[#123f36]">
                    Muốn xem chi tiết đầy đủ?
                  </p>
                  <p className="text-xs text-[#63837b]">
                    Mở trang hóa đơn riêng để xem ảnh trái cây, thông tin mua
                    hàng và tổng kết.
                  </p>
                </div>
                {selectedOrder && (
                  <button
                    type="button"
                    onClick={() => setIsInvoiceModalOpen(true)}
                    className="rounded-full bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#227861]"
                  >
                    Xem hóa đơn
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <div className="sticky bottom-0 border-t border-[#e2f1ed] bg-white p-6 rounded-b-2xl">
          <button
            onClick={onClose}
            className="w-full rounded-lg bg-[#2a8f76] py-3 text-sm font-semibold text-white hover:bg-[#227861] transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
