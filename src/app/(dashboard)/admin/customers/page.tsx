import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { AdminShell } from '@/components/admin/AdminShell';

const AdminCustomers = dynamic(
  () => import('@/components/admin/AdminCustomers').then((m) => ({ default: m.AdminCustomers })),
  {
    loading: () => (
      <div className="flex h-64 items-center justify-center text-[#63837b]">
        Đang tải danh sách khách hàng...
      </div>
    ),
  }
);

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
