'use client';

import type { ChangeEvent, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SiteShell } from '@/components/user/SiteShell';
import { useAuth } from '@/hooks/useAuth';
import { logout } from '@/features/auth';

type ProfileFormData = {
  name: string;
  address: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  ward: string;
};

type PurchasedProduct = {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  image?: string | null;
  orderCode: string;
  orderDate: string;
};

// Order view used in this component
type OrderView = {
  id?: string;
  code?: string;
  createdAt?: string;
  fullName?: string;
  phone?: string;
  status?: string;
  total?: number;
};

type ProfileRowProps = {
  label: string;
  name: keyof ProfileFormData;
  value: string;
  disabled: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-t-3xl bg-[#a8d18b] px-4 py-3 text-[1.05rem] font-black uppercase tracking-tight text-[#174c22] sm:px-6">
      {children}
    </div>
  );
}

function InfoRow({ label, name, value, disabled, onChange }: ProfileRowProps) {
  return (
    <div className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 py-2 sm:grid-cols-[120px_minmax(0,1fr)]">
      <p className="text-sm font-medium text-neutral-700 sm:text-base">
        {label}
      </p>
      {disabled ? (
        <div className="flex min-h-[38px] items-center rounded-full border border-neutral-300 bg-neutral-50 px-4 py-2 text-sm text-neutral-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:text-base">
          <span className="min-w-0 flex-1 truncate">{value || ''}</span>
          <span className="ml-2 text-neutral-300">✎</span>
        </div>
      ) : (
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          className="w-full rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
        />
      )}
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-[#cfe4bd] bg-white shadow-[0_10px_28px_rgba(39,77,38,0.08)]">
      <SectionTitle>{title}</SectionTitle>
      <div className="p-4 sm:p-6">{children}</div>
    </section>
  );
}

function EmptyRow({ message }: { message: string }) {
  return (
    <tr>
      <td
        colSpan={10}
        className="px-4 py-8 text-center text-sm font-medium text-neutral-500"
      >
        {message}
      </td>
    </tr>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<ProfileFormData>({
    name: '',
    address: '',
    phone: '',
    email: '',
    city: '',
    district: '',
    ward: '',
  });
  const [orders, setOrders] = useState<OrderView[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [purchasedProducts, setPurchasedProducts] = useState<PurchasedProduct[]>([]);
  const [purchasedLoading, setPurchasedLoading] = useState(false);
  const [cancellingOrderId, setCancellingOrderId] = useState<string | null>(
    null
  );
  const [cancelError, setCancelError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }
    if (user?.role === 'admin') {
      router.replace('/admin');
    }
  }, [isAuthenticated, isLoading, user, router]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    // Load profile data from localStorage if it exists for this user
    if (user?.id) {
      const profileKey = `demo_profile_${user.id}`;
      const savedProfile = localStorage.getItem(profileKey);
      if (savedProfile) {
        try {
          const parsed = JSON.parse(savedProfile) as Partial<ProfileFormData>;
          setFormData({
            name: parsed.name ?? user?.name ?? '',
            address: parsed.address ?? user?.address ?? '',
            phone: parsed.phone ?? user?.phone ?? '',
            email: parsed.email ?? user?.email ?? '',
            city: parsed.city ?? user?.city ?? '',
            district: parsed.district ?? user?.district ?? '',
            ward: parsed.ward ?? user?.ward ?? '',
          });
          return;
        } catch {
          // ignore malformed storage data
        }
      }
    }

    // Fallback to user data
    setFormData({
      name: user?.name ?? '',
      address: user?.address ?? '',
      phone: user?.phone ?? '',
      email: user?.email ?? '',
      city: user?.city ?? '',
      district: user?.district ?? '',
      ward: user?.ward ?? '',
    });
  }, [isLoading, user]);

  // Fetch orders and purchased products when user is loaded
  useEffect(() => {
    if (!user || !user.id || isLoading) return;

    const fetchOrdersAndProducts = async () => {
      try {
        setOrdersLoading(true);
        setPurchasedLoading(true);

        // Fetch đơn hàng và sản phẩm đã mua song song
        const [ordersRes, purchasedRes] = await Promise.all([
          fetch('/api/orders', { cache: 'no-store', credentials: 'include' }),
          fetch('/api/users/me/purchased-products', { cache: 'no-store', credentials: 'include' }),
        ]);

        if (ordersRes.ok) {
          const result = await ordersRes.json();
          setOrders((result.data || []) as OrderView[]);
        }

        if (purchasedRes.ok) {
          const purchasedResult = await purchasedRes.json();
          setPurchasedProducts((purchasedResult.data || []) as PurchasedProduct[]);
        }
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setOrdersLoading(false);
        setPurchasedLoading(false);
      }
    };

    fetchOrdersAndProducts();
  }, [user, isLoading]);

  const handleLogout = async () => {
    try {
      await logout();

      // Clear all profile data for all users
      const keys = Object.keys(localStorage);
      keys.forEach((key) => {
        if (key.startsWith('demo_profile_')) {
          localStorage.removeItem(key);
        }
      });
    } catch {
      // ignore
    }

    router.replace('/login');
    router.refresh();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditProfile = () => {
    setIsEditing(true);
  };

  const handleSaveProfile = () => {
    try {
      if (user?.id) {
        const profileKey = `demo_profile_${user.id}`;
        localStorage.setItem(profileKey, JSON.stringify(formData));
      }
      setIsEditing(false);
    } catch {
      // ignore
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    if (!user?.id) return;

    try {
      setCancellingOrderId(orderId);
      setCancelError(null);

      const response = await fetch(`/api/orders/${orderId}/cancel`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to cancel order');
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          String(order.code) === String(orderId)
            ? { ...order, status: 'cancelled' }
            : order
        )
      );

      // Refetch đơn hàng và sản phẩm đã mua sau khi huỷ
      const [ordersResponse, purchasedResponse] = await Promise.all([
        fetch('/api/orders', { credentials: 'include', cache: 'no-store' }),
        fetch('/api/users/me/purchased-products', { credentials: 'include', cache: 'no-store' }),
      ]);
      if (ordersResponse.ok) {
        const result = await ordersResponse.json();
        setOrders((result.data || []) as OrderView[]);
      }
      if (purchasedResponse.ok) {
        const purchasedResult = await purchasedResponse.json();
        setPurchasedProducts((purchasedResult.data || []) as PurchasedProduct[]);
      }
    } catch (err: unknown) {
      console.error('Failed to cancel order:', err);
      function getErrorMessage(e: unknown) {
        if (e instanceof Error) return e.message;
        if (
          typeof e === 'object' &&
          e &&
          'message' in e &&
          typeof (e as { message?: unknown }).message === 'string'
        ) {
          return (e as { message?: unknown }).message as string;
        }
        return String(e ?? 'Failed to cancel order');
      }

      setCancelError(getErrorMessage(err));
    } finally {
      setCancellingOrderId(null);
    }
  };

  const profileFields = [
    { label: 'Họ và tên', name: 'name' as const, value: formData.name },
    { label: 'Số điện thoại', name: 'phone' as const, value: formData.phone },
    { label: 'Email', name: 'email' as const, value: formData.email },
    { label: 'Địa chỉ', name: 'address' as const, value: formData.address },
    { label: 'Tỉnh / Thành phố', name: 'city' as const, value: formData.city },
    {
      label: 'Quận / Huyện',
      name: 'district' as const,
      value: formData.district,
    },
    { label: 'Phường / Xã', name: 'ward' as const, value: formData.ward },
  ];

  const getStatusBadge = (status: string) => {
    const statusMap: Record<
      string,
      { bg: string; text: string; label: string }
    > = {
      pending: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        label: '⏳ Chờ xác nhận',
      },
      confirmed: {
        bg: 'bg-emerald-100',
        text: 'text-emerald-800',
        label: '✅ Đã xác nhận',
      },
      shipping: {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        label: '📦 Đang giao',
      },
      completed: {
        bg: 'bg-green-100',
        text: 'text-green-800',
        label: '✓ Đã giao',
      },
      cancelled: {
        bg: 'bg-red-100',
        text: 'text-red-800',
        label: '✕ Đã hủy',
      },
    };
    return statusMap[status] || statusMap.pending;
  };

  // Don't render anything while redirecting admin or unauthenticated users
  if (isLoading || !isAuthenticated || user?.role === 'admin') {
    return null;
  }

  return (
    <SiteShell>
      <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <Panel title="Thông tin cá nhân">
            <div className="space-y-4">
              <div className="space-y-1">
                {profileFields.map((field) => (
                  <InfoRow
                    key={field.label}
                    label={field.label}
                    name={field.name}
                    value={field.value}
                    disabled={!isEditing}
                    onChange={handleInputChange}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={isEditing ? handleSaveProfile : handleEditProfile}
                className="mx-auto block rounded-full border border-[#cdbf9e] bg-[#efe4c9] px-5 py-2.5 text-sm font-semibold text-[#6d5a35] transition hover:bg-[#e7d7b3]"
              >
                {isEditing ? 'Lưu' : 'Chỉnh sửa'}
              </button>
            </div>
          </Panel>

          <div className="grid gap-4 lg:grid-cols-2">
            <Panel title="Sản phẩm đã mua">
              <table className="w-full border-separate border-spacing-0">
                <tbody>
                  {purchasedLoading ? (
                    <tr>
                      <td colSpan={2} className="px-4 py-8 text-center text-sm font-medium text-neutral-500">
                        <div className="flex items-center justify-center gap-2">
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-green-600" />
                          Đang tải...
                        </div>
                      </td>
                    </tr>
                  ) : purchasedProducts.length > 0 ? (
                    purchasedProducts.slice(0, 10).map((product, idx) => (
                      <tr
                        key={`${product.orderCode}-${product.productId}-${idx}`}
                        className="border-b border-neutral-100 last:border-b-0 hover:bg-neutral-50 transition-colors"
                      >
                        <td className="py-2.5 align-middle">
                          <p className="truncate text-sm font-semibold text-neutral-900">
                            {product.productName}
                          </p>
                          <p className="text-xs text-neutral-400">
                            {product.orderCode}
                            {product.orderDate
                              ? ` · ${new Date(product.orderDate).toLocaleDateString('vi-VN')}`
                              : ''}
                          </p>
                        </td>
                        <td className="py-2.5 pl-2 text-right align-middle whitespace-nowrap">
                          <p className="text-sm font-semibold text-[#8a4b3a]">
                            {product.lineTotal.toLocaleString('vi-VN')}đ
                          </p>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyRow message="Chưa có sản phẩm nào đã giao" />
                  )}
                </tbody>
              </table>
            </Panel>

            <Panel title="Lịch sử đơn hàng gần đây">
              {cancelError && (
                <div className="mb-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                  {cancelError}
                </div>
              )}
              <table className="w-full border-separate border-spacing-0">
                <tbody>
                  {ordersLoading ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-4 py-8 text-center text-sm font-medium text-neutral-500"
                      >
                        <div className="flex items-center justify-center gap-2">
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-green-600"></div>
                          Đang tải...
                        </div>
                      </td>
                    </tr>
                  ) : orders.length > 0 ? (
                    orders.slice(0, 10).map((order) => {
                      const statusBadge = getStatusBadge(
                        String(order.status ?? '')
                      );
                      const orderDate = order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString('vi-VN')
                        : '';
                      return (
                        <tr
                          key={order.id}
                          className="border-b border-neutral-100 last:border-b-0 align-top hover:bg-neutral-50"
                        >
                          <td className="py-3 pr-3 text-sm text-neutral-900">
                            <p className="font-semibold">{order.code}</p>
                            <p className="text-xs text-neutral-600">
                              {orderDate}
                            </p>
                            <p className="text-xs text-neutral-600 mt-1">
                              {order.fullName} - {order.phone}
                            </p>
                          </td>
                          <td className="py-3 px-3">
                            <div className="flex flex-col gap-1">
                              <p className="font-semibold text-neutral-900">
                                {order.total?.toLocaleString('vi-VN')}đ
                              </p>
                              <span
                                className={`inline-block px-2 py-1 rounded text-xs font-semibold w-fit ${statusBadge.bg} ${statusBadge.text}`}
                              >
                                {statusBadge.label}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 pl-3 text-right">
                            {order.status === 'pending' ? (
                              <button
                                type="button"
                                onClick={() =>
                                  handleCancelOrder(String(order.code ?? ''))
                                }
                                disabled={cancellingOrderId === order.code}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
                              >
                                {cancellingOrderId === order.code ? (
                                  <>
                                    <div className="h-3 w-3 animate-spin rounded-full border-2 border-red-300 border-t-red-600"></div>
                                    Đang hủy...
                                  </>
                                ) : (
                                  'Hủy đơn'
                                )}
                              </button>
                            ) : null}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <EmptyRow message="Không có đơn hàng" />
                  )}
                </tbody>
              </table>
            </Panel>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full rounded-full bg-[#d94c45] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_18px_rgba(217,76,69,0.18)] transition hover:bg-[#c9433c]"
          >
            Đăng xuất
          </button>
        </div>
      </div>
    </SiteShell>
  );
}
