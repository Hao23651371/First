/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Order } from '@/types/order';
import { OrderInvoiceView } from './OrderInvoiceView';

type OrderInvoiceModalProps = {
  isOpen: boolean;
  order: any | null;
  onClose: () => void;
};

export function OrderInvoiceModal({
  isOpen,
  order,
  onClose,
}: OrderInvoiceModalProps) {
  const [orderItems, setOrderItems] = useState<any[] | null>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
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
    async function loadItems() {
      if (!order) return;
      // if items embedded, use them
      if (order.items && Array.isArray(order.items)) {
        setOrderItems(order.items);
        return;
      }

      try {
        const res = await fetch(
          `/api/orders?code=${encodeURIComponent(order.code)}`
        );
        if (!res.ok) return;
        const payload = await res.json();
        if (mounted) setOrderItems(payload?.data?.items ?? []);
      } catch (err) {
        console.error(err);
      }
    }

    loadItems();
    return () => {
      mounted = false;
    };
  }, [order]);

  if (!isOpen || !order) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#edf8f6] p-4 shadow-[0_20px_60px_rgba(4,84,74,0.22)] md:p-6">
        <div className="sticky top-0 z-10 mb-4 flex items-center justify-between rounded-2xl border border-[#dcefe9] bg-white/95 px-4 py-3 backdrop-blur">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">
              Chi tiết hóa đơn
            </p>
            <h3 className="text-lg font-bold text-[#123f36]">Xem hóa đơn</h3>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/admin/orders/${order.code}`}
              className="rounded-full border border-[#d7ebe6] px-3 py-2 text-sm font-semibold text-[#2a8f76] transition hover:bg-[#ecf6f4]"
            >
              Mở trang riêng
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#2a8f76] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#227861]"
            >
              Đóng
            </button>
          </div>
        </div>

        <OrderInvoiceView order={order} orderItems={orderItems ?? []} />
      </div>
    </div>
  );
}
