import { Suspense } from 'react';
import type { Metadata } from 'next';
import { AdminShell } from '@/components/admin/AdminShell';
import AdminOrders from '@/components/admin/AdminOrders';

export const metadata: Metadata = {
  title: 'Đơn hàng',
  description: 'Quản lý và theo dõi đơn hàng.',
};

export default function OrdersPage() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="flex h-64 items-center justify-center text-[#63837b]">
            Đang tải đơn hàng...
          </div>
        }
      >
        <AdminOrders />
      </Suspense>
    </AdminShell>
  );
}
