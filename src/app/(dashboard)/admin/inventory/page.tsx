import type { Metadata } from 'next';
import { AdminShell } from '@/components/admin/AdminShell';
import { AdminInventory } from '@/components/admin/AdminInventory';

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
