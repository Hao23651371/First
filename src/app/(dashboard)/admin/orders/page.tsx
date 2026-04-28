import { AdminShell } from '@/components/admin/AdminShell';
import { AdminOrders } from '@/components/admin/AdminOrders';

export default function OrdersPage() {
  return (
    <AdminShell>
      <AdminOrders />
    </AdminShell>
  );
}
