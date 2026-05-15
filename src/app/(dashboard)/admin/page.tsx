import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { AdminShell } from '@/components/admin/AdminShell';

const AdminDashboard = dynamic(
  () => import('@/components/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard })),
  {
    loading: () => (
      <div className="flex h-64 items-center justify-center text-[#63837b]">
        Đang tải dashboard...
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  description: 'Tổng quan quản trị Fresh Fruit.',
};

export default function DashboardPage() {
  return (
    <AdminShell>
      <AdminDashboard />
    </AdminShell>
  );
}
