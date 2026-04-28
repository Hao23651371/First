"use client";

import type { ChangeEvent, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SiteShell } from '@/components/user/SiteShell';
import { useAuth } from '@/hooks/useAuth';

type ProfileFormData = {
  name: string;
  address: string;
  phone: string;
  email: string;
};

type PurchasedProduct = {
  name: string;
  price: string;
  imageAlt: string;
};

type RecentOrder = {
  code: string;
  date: string;
  total: string;
  status: string;
  delivery: string;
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
      <p className="text-sm font-medium text-neutral-700 sm:text-base">{label}</p>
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
      <td colSpan={10} className="px-4 py-8 text-center text-sm font-medium text-neutral-500">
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
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const savedUser = localStorage.getItem('demo_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as Partial<ProfileFormData>;
        setFormData({
          name: parsed.name ?? user?.name ?? '',
          address: parsed.address ?? user?.address ?? '',
          phone: parsed.phone ?? user?.phone ?? '',
          email: parsed.email ?? user?.email ?? '',
        });
        return;
      } catch {
        // ignore malformed storage data
      }
    }

    setFormData({
      name: user?.name ?? '',
      address: user?.address ?? '',
      phone: user?.phone ?? '',
      email: user?.email ?? '',
    });
  }, [isLoading, user]);

  const handleLogout = () => {
    try {
      localStorage.removeItem('demo_token');
      localStorage.removeItem('demo_user');
      localStorage.removeItem('demo_role');
    } catch {
      // ignore
    }

    router.push('/login');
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
      const updatedUser = {
        ...user,
        ...formData,
      };
      localStorage.setItem('demo_user', JSON.stringify(updatedUser));
      setIsEditing(false);
    } catch {
      // ignore
    }
  };

  const profileFields = [
    { label: 'Họ và tên', name: 'name' as const, value: formData.name },
    { label: 'Địa chỉ', name: 'address' as const, value: formData.address },
    { label: 'Số điện thoại', name: 'phone' as const, value: formData.phone },
    { label: 'Email', name: 'email' as const, value: formData.email },
  ];

  const purchasedProducts: PurchasedProduct[] = [];
  const recentOrders: RecentOrder[] = [];

  return (
    <SiteShell>
      <div className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6 lg:px-8">
        <div className="grid gap-4 xl:grid-cols-[2.15fr_1.05fr]">
          <div className="space-y-4">
            <Panel title="Thông tin cá nhân">
              {isLoading ? (
                <div className="space-y-3 py-2">
                  <div className="h-10 animate-pulse rounded-full bg-neutral-100" />
                  <div className="h-10 animate-pulse rounded-full bg-neutral-100" />
                  <div className="h-10 animate-pulse rounded-full bg-neutral-100" />
                  <div className="h-10 animate-pulse rounded-full bg-neutral-100" />
                </div>
              ) : (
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
              )}
            </Panel>

            <div className="grid gap-4 xl:grid-cols-2">
              <Panel title="Sản phẩm đã mua">
                <table className="w-full border-separate border-spacing-0">
                  <tbody>
                    {purchasedProducts.length > 0 ? (
                      purchasedProducts.map((product) => (
                        <tr key={`${product.name}-${product.price}`} className="border-b border-neutral-100 last:border-b-0">
                          <td className="py-3 align-top">
                            <div className="grid grid-cols-[72px_minmax(0,1fr)] gap-3">
                              <div className="h-16 w-16 rounded-xl bg-neutral-100" aria-hidden />
                              <div>
                                <p className="text-base font-semibold text-neutral-900">{product.name}</p>
                                <p className="text-sm text-[#8a4b3a]">{product.price}</p>
                                <p className="mt-1 text-xs text-neutral-500">{product.imageAlt}</p>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <EmptyRow message="Không có sản phẩm" />
                    )}
                  </tbody>
                </table>
              </Panel>

              <Panel title="Lịch sử đơn hàng gần đây">
                <table className="w-full border-separate border-spacing-0">
                  <tbody>
                    {recentOrders.length > 0 ? (
                      recentOrders.map((order) => (
                        <tr key={order.code} className="border-b border-neutral-100 last:border-b-0 align-top">
                          <td className="py-3 pr-3 text-sm text-neutral-900">
                            <p className="font-semibold">Mã đơn hàng: {order.code}</p>
                            <p>Ngày đặt: {order.date}</p>
                            <p>Tổng tiền: {order.total}</p>
                          </td>
                          <td className="py-3 text-right text-sm font-medium text-neutral-700">{order.status}</td>
                          <td className="py-3 pl-3 text-right text-sm text-neutral-700">{order.delivery}</td>
                        </tr>
                      ))
                    ) : (
                      <EmptyRow message="Không có thông tin" />
                    )}
                  </tbody>
                </table>
              </Panel>
            </div>
          </div>

          <div className="space-y-4">
            <Panel title="Cài đặt bảo mật">
              <div className="space-y-2 text-sm text-neutral-800 sm:text-base">
                <p><span className="font-semibold">Mã đơn hàng:</span> {user?.lastOrderCode ?? ''}</p>
                <p><span className="font-semibold">Ngày đặt:</span> {user?.lastOrderDate ?? ''}</p>
                <p><span className="font-semibold">Tổng tiền:</span> {user?.lastOrderTotal ?? ''}</p>
                <p><span className="font-semibold">Trạng thái:</span> {user?.lastOrderStatus ?? ''}</p>
                <p><span className="font-semibold">Vận chuyển:</span> {user?.deliveryStatus ?? ''}</p>
              </div>
            </Panel>

            <Panel title="Đổi mật khẩu">
              <div className="space-y-4">
                <label className="block text-sm font-medium text-neutral-700">
                  Current
                  <input type="password" placeholder="Current mật khẩu" className="mt-2 w-full rounded-full border border-neutral-300 bg-neutral-50 px-4 py-2.5 outline-none transition focus:border-green-600" />
                </label>
                <label className="block text-sm font-medium text-neutral-700">
                  Mới
                  <input type="password" placeholder="Mới mật khẩu" className="mt-2 w-full rounded-full border border-neutral-300 bg-neutral-50 px-4 py-2.5 outline-none transition focus:border-green-600" />
                </label>
                <label className="block text-sm font-medium text-neutral-700">
                  Confirm khẩu
                  <input type="password" placeholder="Confirm mật khẩu" className="mt-2 w-full rounded-full border border-neutral-300 bg-neutral-50 px-4 py-2.5 outline-none transition focus:border-green-600" />
                </label>
                <button type="button" className="mx-auto block rounded-full border border-[#cdbf9e] bg-[#efe4c9] px-5 py-2.5 text-sm font-semibold text-[#6d5a35] transition hover:bg-[#e7d7b3]">
                  Lưu thay đổi
                </button>
              </div>
            </Panel>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full rounded-full bg-[#d94c45] px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_18px_rgba(217,76,69,0.18)] transition hover:bg-[#c9433c]"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
