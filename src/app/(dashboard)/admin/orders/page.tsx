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
      <AdminOrders />
    </AdminShell>
  );
}
