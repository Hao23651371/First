import { AdminShell } from '@/components/admin/AdminShell';
import { AdminCustomers } from '@/components/admin/AdminCustomers';

export default function CustomersPage() {
  return (
    <AdminShell>
      <AdminCustomers />
    </AdminShell>
  );
}
