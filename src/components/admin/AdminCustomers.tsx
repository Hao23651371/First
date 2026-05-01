"use client";

import { useEffect, useState } from 'react';
import { ActionDropdown } from '../ui/ActionDropdown';
import { CustomerDetailModal } from './CustomerDetailModal';
import { formatCurrency } from '@/utils/formatCurrency';

type CustomerSummary = {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  customerCode?: string;
  orderCount: number;
  totalSpent: number;
  latestOrderCode?: string;
};

export function AdminCustomers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
  const [customersList, setCustomersList] = useState<CustomerSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/admin/customers');
        if (!res.ok) return;
        const payload = await res.json();
        const data = payload?.data ?? [];
        if (mounted) setCustomersList(data.map((c: any) => ({
          id: c.id,
          name: c.name,
          email: c.email,
          phone: c.phone,
          address: c.address,
          customerCode: c.id,
          orderCount: Number(c.orderCount ?? 0),
          totalSpent: Number(c.totalSpent ?? 0),
          latestOrderCode: c.latestOrderCode,
        })));
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  const handleViewCustomer = (customerId: string) => {
    const customer = customersList.find((c) => c.id === customerId);
    if (customer) {
      setSelectedCustomer(customer);
      setIsModalOpen(true);
    }
  };

  const handleDeleteCustomer = (customerId: string) => {
    console.log('Xóa khách hàng:', customerId);
    if (confirm(`Bạn có chắc chắn muốn xóa khách hàng này không?`)) {
      alert(`Khách hàng ${customerId} đã bị xóa`);
    }
  };

  const handleCancelCustomer = (customerId: string) => {
    console.log('Hủy khách hàng:', customerId);
    if (confirm(`Bạn có chắc chắn muốn hủy khách hàng này không?`)) {
      alert(`Khách hàng ${customerId} đã bị hủy`);
    }
  };
  return (
    <>
      <CustomerDetailModal
        isOpen={isModalOpen}
        customer={selectedCustomer}
        onClose={() => setIsModalOpen(false)}
      />

      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#123f36]">Quản lý Khách hàng</h1>
            <p className="text-sm text-[#63837b]">Theo dõi và quản lý thông tin khách hàng và tương tác với họ.</p>
          </div>
          <button type="button" className="rounded-xl bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#227861]">
            + Thêm khách hàng
          </button>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#1f6053]">Quản lý Khách hàng</h2>
          <input type="text" placeholder="Tìm kiếm khách hàng..." className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm" />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Mã Khách Hàng</th>
                <th className="px-2 py-3">Khách Hàng</th>
                <th className="px-2 py-3">Email</th>
                <th className="px-2 py-3">Số Đơn Hàng</th>
                <th className="px-2 py-3">Tổng Chi Tiêu</th>
                <th className="px-2 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {customersList.map((customer) => (
                <tr key={customer.id} className="border-b border-[#edf6f3]">
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{customer.customerCode}</td>
                  <td className="px-2 py-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">👤</span>
                      <span className="font-semibold text-[#1f6658]">{customer.name}</span>
                    </div>
                  </td>
                  <td className="px-2 py-3">{customer.email}</td>
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{customer.orderCount} đơn</td>
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">{formatCurrency(customer.totalSpent)}</td>
                  <td className="px-2 py-3 text-center">
                    <ActionDropdown
                      actions={[
                        {
                          label: 'Xem',
                          icon: '👁',
                          action: () => handleViewCustomer(customer.id),
                        },
                        {
                          label: 'Hủy',
                          icon: '✕',
                          action: () => handleCancelCustomer(customer.id),
                        },
                        {
                          label: 'Xóa',
                          icon: '🗑',
                          action: () => handleDeleteCustomer(customer.id),
                          className: 'text-red-600 hover:bg-red-50',
                        },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#e2f1ed] pt-4 text-sm text-[#7f9d95]">
          <span>Hiển thị 1 - {customersList.length} trong số {customersList.length} khách hàng</span>
          <div className="flex gap-1">
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              ←
            </button>
            <button type="button" className="rounded bg-[#1f775f] px-2 py-1 text-white">
              1
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              2
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              3
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              124
            </button>
            <button type="button" className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]">
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
