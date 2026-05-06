import type { Metadata } from 'next';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminCustomers } from '@/components/admin/AdminCustomers';

export const metadata: Metadata = {
  title: 'Khách hàng',
  description: 'Danh sách khách hàng và lịch sử mua hàng.',
};

export default function CustomersPage() {
  return (
    <AdminShell>
      <AdminCustomers />
    </AdminShell>
  );
}
