/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { ActionDropdown } from '../ui/ActionDropdown';
import { CustomerDetailModal } from './CustomerDetailModal';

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

type CustomerCreateValues = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  password: string;
};

type CustomerCreateErrors = Partial<Record<keyof CustomerCreateValues, string>>;

function normalizeCustomerRow(c: any): CustomerSummary {
  const rawId = c?.id ?? c?.customerId ?? c?.userId ?? '';
  const normalizedId =
    typeof rawId === 'number'
      ? `U${String(rawId).padStart(3, '0')}`
      : String(rawId).match(/^\d+$/)
        ? `U${String(rawId).padStart(3, '0')}`
        : String(rawId || '');

  return {
    id: normalizedId,
    name: c?.fullName ?? c?.name ?? c?.full_name ?? '',
    email: c?.email ?? c?.emailAddress ?? '',
    phone: c?.phone ?? c?.phoneNumber ?? '',
    address: c?.address ?? '',
    customerCode: normalizedId,
    orderCount: Number(c?.orderCount ?? 0),
    totalSpent: Number(c?.totalSpent ?? 0),
    latestOrderCode: c?.latestOrderCode,
  };
}

export function AdminCustomers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
  const [customerToDelete, setCustomerToDelete] =
    useState<CustomerSummary | null>(null);
  const [customersList, setCustomersList] = useState<CustomerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [fieldErrors, setFieldErrors] = useState<CustomerCreateErrors>({});
  const [createValues, setCreateValues] = useState<CustomerCreateValues>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
  });

  const passwordPattern = /^[A-Za-z0-9]+$/;

  const validateCreateCustomer = () => {
    const errors: CustomerCreateErrors = {};

    if (!createValues.fullName.trim()) {
      errors.fullName = 'Vui lòng nhập tên khách hàng.';
    }

    const emailValue = createValues.email.trim();
    if (!emailValue) {
      errors.email = 'Vui lòng nhập email.';
    } else if (!/^\S+@\S+\.\S+$/.test(emailValue)) {
      errors.email = 'Email không hợp lệ.';
    }

    const phoneValue = createValues.phone.trim();
    if (!phoneValue) {
      errors.phone = 'Vui lòng nhập số điện thoại.';
    } else if (!/^0\d{9}$/.test(phoneValue)) {
      errors.phone = 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.';
    }

    const passwordValue = createValues.password;
    if (!passwordValue) {
      errors.password = 'Vui lòng nhập mật khẩu.';
    } else if (/\s/.test(passwordValue)) {
      errors.password = 'Mật khẩu không được chứa khoảng trắng.';
    } else if (!passwordPattern.test(passwordValue)) {
      errors.password = 'Mật khẩu không được có ký tự đặc biệt.';
    } else if (passwordValue.length < 6) {
      errors.password = 'Mật khẩu phải có ít nhất 6 ký tự.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const loadCustomers = async () => {
    try {
      const res = await fetch('/api/admin/customers');
      if (!res.ok) return;
      const payload = await res.json();
      const data = payload?.data ?? [];
      setCustomersList(data.map(normalizeCustomerRow));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/admin/customers');
        if (!res.ok) return;
        const payload = await res.json();
        const data = payload?.data ?? [];
        if (mounted) setCustomersList(data.map(normalizeCustomerRow));
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!submitSuccess) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSubmitSuccess('');
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [submitSuccess]);

  useEffect(() => {
    if (!submitError) {
      return;
    }

    const timer = window.setTimeout(() => {
      setSubmitError('');
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [submitError]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadCustomers();
    setIsRefreshing(false);
  };

  const openAddCustomerModal = () => {
    setSubmitError('');
    setSubmitSuccess('');
    setFieldErrors({});
    setCreateValues({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      password: '',
    });
    setIsAddModalOpen(true);
  };

  const handleCreateCustomer = async () => {
    setSubmitError('');
    if (!validateCreateCustomer()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/admin/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(createValues),
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitError(data?.error || 'Không thể thêm khách hàng.');
        return;
      }

      setSubmitSuccess('Đã thêm khách hàng mới thành công.');
      setIsAddModalOpen(false);
      setFieldErrors({});
      await loadCustomers();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Không thể thêm khách hàng.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleViewCustomer = (customerId: string) => {
    const customer = customersList.find((c) => c.id === customerId);
    if (customer) {
      setSelectedCustomer(customer);
      setIsModalOpen(true);
    }
  };

  const handleDeleteCustomer = async (customerId: string) => {
    const targetCustomer =
      customersList.find((customer) => customer.id === customerId) ?? null;
    if (!targetCustomer) {
      return;
    }

    setSubmitError('');
    setCustomerToDelete(targetCustomer);
    setIsDeleteConfirmOpen(true);
  };

  const confirmDeleteCustomer = async () => {
    if (!customerToDelete) {
      setIsDeleteConfirmOpen(false);
      return;
    }

    try {
      const response = await fetch(
        `/api/admin/customers/${encodeURIComponent(customerToDelete.id)}`,
        {
          method: 'DELETE',
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setSubmitError(data?.error || 'Không thể xóa khách hàng.');
        return;
      }

      setSubmitSuccess(`Đã xóa khách hàng ${customerToDelete.id} thành công.`);
      setIsDeleteConfirmOpen(false);
      setCustomerToDelete(null);
      await loadCustomers();
    } catch (error) {
      console.error(error);
      setSubmitError('Không thể xóa khách hàng.');
    }
  };

  const closeDeleteConfirm = () => {
    setIsDeleteConfirmOpen(false);
    setCustomerToDelete(null);
  };

  const updateCreateValue = (
    field: keyof CustomerCreateValues,
    value: string
  ) => {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setCreateValues((current) => ({ ...current, [field]: value }));
  };
  return (
    <>
      <CustomerDetailModal
        isOpen={isModalOpen}
        customer={selectedCustomer}
        onClose={() => setIsModalOpen(false)}
      />

      {submitSuccess && (
        <div className="fixed right-4 top-4 z-[60] w-[min(92vw,26rem)] rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-emerald-50 px-5 py-4 shadow-[0_18px_40px_rgba(16,185,129,0.18)] ring-1 ring-emerald-100">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-white shadow-md">
              ✓
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold text-emerald-800">Thành công</p>
              <p className="mt-1 text-sm leading-6 text-emerald-700">
                {submitSuccess}
              </p>
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div className="fixed right-4 top-4 z-[60] w-[min(92vw,26rem)] rounded-2xl border border-rose-200 bg-gradient-to-r from-rose-50 via-white to-rose-50 px-5 py-4 shadow-[0_18px_40px_rgba(244,63,94,0.16)] ring-1 ring-rose-100">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-500 text-lg font-bold text-white shadow-md">
              !
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold text-rose-800">
                Không thể thực hiện
              </p>
              <p className="mt-1 text-sm leading-6 text-rose-700">
                {submitError}
              </p>
            </div>
          </div>
        </div>
      )}

      {isDeleteConfirmOpen && customerToDelete && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-3xl border border-[#d9efe9] bg-white p-6 shadow-[0_24px_60px_rgba(18,63,54,0.18)]">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-600">
                !
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold text-[#123f36]">
                  Xóa khách hàng
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#5b7770]">
                  Bạn có chắc chắn muốn xóa khách hàng{' '}
                  <span className="font-semibold text-[#1f6658]">
                    {customerToDelete.name || customerToDelete.id}
                  </span>{' '}
                  không?
                </p>
                <p className="mt-2 text-xs text-[#7f9d95]">
                  Hành động này sẽ ẩn khách hàng khỏi danh sách hiện tại.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeDeleteConfirm}
                className="rounded-xl border border-[#d7ebe6] px-4 py-2 text-sm font-semibold text-[#3a665d] hover:bg-[#ecf6f4]"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={confirmDeleteCustomer}
                className="rounded-xl bg-gradient-to-r from-rose-500 to-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-rose-500/20 hover:from-rose-600 hover:to-rose-700"
              >
                Xóa khách hàng
              </button>
            </div>
          </div>
        </div>
      )}

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-[#123f36]">
                Thêm khách hàng mới
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-2xl text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              {submitError && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {submitError}
                </div>
              )}

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#123f36]">
                  Tên khách hàng *
                </label>
                <input
                  type="text"
                  value={createValues.fullName}
                  onChange={(event) =>
                    updateCreateValue('fullName', event.target.value)
                  }
                  className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
                  placeholder="Nhập họ và tên"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    * {fieldErrors.fullName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold text-[#123f36]">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={createValues.email}
                    onChange={(event) =>
                      updateCreateValue('email', event.target.value)
                    }
                    className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
                    placeholder="example@freshfruit.com"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      * {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold text-[#123f36]">
                    Số điện thoại *
                  </label>
                  <input
                    type="text"
                    value={createValues.phone}
                    onChange={(event) =>
                      updateCreateValue('phone', event.target.value)
                    }
                    maxLength={10}
                    inputMode="numeric"
                    className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
                    placeholder="Nhập số điện thoại"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      * {fieldErrors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#123f36]">
                  Địa chỉ
                </label>
                <input
                  type="text"
                  value={createValues.address}
                  onChange={(event) =>
                    updateCreateValue('address', event.target.value)
                  }
                  className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
                  placeholder="Nhập địa chỉ"
                />
                {fieldErrors.address && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    * {fieldErrors.address}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold text-[#123f36]">
                  Mật khẩu *
                </label>
                <input
                  type="password"
                  value={createValues.password}
                  onChange={(event) =>
                    updateCreateValue('password', event.target.value)
                  }
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
                  placeholder="Không khoảng trắng, không ký tự đặc biệt"
                />
                {fieldErrors.password && (
                  <p className="mt-1 text-xs font-medium text-rose-600">
                    * {fieldErrors.password}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-lg border border-[#d7ebe6] px-4 py-2 text-sm font-semibold text-[#3a665d] hover:bg-[#ecf6f4]"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleCreateCustomer}
                  disabled={isSubmitting}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold text-white ${isSubmitting ? 'cursor-not-allowed bg-[#89bdb0]' : 'bg-[#2a8f76] hover:bg-[#227861]'}`}
                >
                  {isSubmitting ? 'Đang lưu...' : 'Thêm khách hàng'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="mb-3 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#123f36]">
              Quản lý Khách hàng
            </h1>
            <p className="text-sm text-[#63837b]">
              Theo dõi và quản lý thông tin khách hàng và tương tác với họ.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddCustomerModal}
            className="rounded-xl bg-[#2a8f76] px-4 py-2 text-sm font-semibold text-white hover:bg-[#227861]"
          >
            + Thêm khách hàng
          </button>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)] md:p-5">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[#1f6053]">
            Quản lý Khách hàng
          </h2>
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Tìm kiếm khách hàng..."
              className="rounded-lg border border-[#d7ebe6] px-3 py-1.5 text-sm"
            />
            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
                isRefreshing
                  ? 'bg-[#d7ebe6] text-[#63837b] cursor-not-allowed'
                  : 'bg-[#2a8f76] text-white hover:bg-[#227861]'
              }`}
              title="Tải lại danh sách khách hàng"
            >
              {isRefreshing ? '⟳ Đang tải...' : '⟳ Tải lại'}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-[#365f56]">
            <thead>
              <tr className="border-b border-[#e2f1ed] text-xs uppercase tracking-wide text-[#7f9d95]">
                <th className="px-2 py-3">Mã Khách Hàng</th>
                <th className="px-2 py-3">Tên Khách Hàng</th>
                <th className="px-2 py-3">Email</th>
                <th className="px-2 py-3">Số Điện Thoại</th>
                <th className="px-2 py-3 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody>
              {customersList.map((customer) => (
                <tr key={customer.id} className="border-b border-[#edf6f3]">
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">
                    {customer.id}
                  </td>
                  <td className="px-2 py-3 font-semibold text-[#1f6658]">
                    {customer.name}
                  </td>
                  <td className="px-2 py-3">{customer.email}</td>
                  <td className="px-2 py-3">{customer.phone || 'N/A'}</td>
                  <td className="px-2 py-3 text-center">
                    <ActionDropdown
                      actions={[
                        {
                          label: 'Xem',
                          icon: '👁',
                          action: () => handleViewCustomer(customer.id),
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
          <span>
            Hiển thị 1 - {customersList.length} trong số {customersList.length}{' '}
            khách hàng
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              ←
            </button>
            <button
              type="button"
              className="rounded bg-[#1f775f] px-2 py-1 text-white"
            >
              1
            </button>
            <button
              type="button"
              className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              2
            </button>
            <button
              type="button"
              className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              3
            </button>
            <button
              type="button"
              className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              124
            </button>
            <button
              type="button"
              className="rounded px-2 py-1 text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
