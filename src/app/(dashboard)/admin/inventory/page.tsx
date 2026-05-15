import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { AdminShell } from '@/components/admin/AdminShell';

const AdminInventory = dynamic(
  () => import('@/components/admin/AdminInventory').then((m) => ({ default: m.AdminInventory })),
  {
    loading: () => (
      <div className="flex h-64 items-center justify-center text-[#63837b]">
        Đang tải kho hàng...
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: 'Quản lý kho',
  description: 'Quản lý sản phẩm, tồn kho và trạng thái bán hàng.',
};

export default function InventoryPage() {
  return (
    <AdminShell>
      <AdminInventory />
    </AdminShell>
  );
}
