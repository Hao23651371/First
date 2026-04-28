"use client";

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminLogoutButton } from './AdminLogoutButton';

const menuItems = [
  { href: '/admin', label: 'Tổng quan' },
  { href: '/admin/orders', label: 'Đơn hàng' },
  { href: '/admin/inventory', label: 'Kho hàng' },
  { href: '/admin/customers', label: 'Khách hàng' },
  { href: '/admin/reports', label: 'Báo cáo' },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useAuth();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    setIsReady(true);
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#e9f5f3]">
        <div className="text-center">
          <p className="text-[#1f775f] font-semibold">Đang tải...</p>
        </div>
      </div>
    );
  }

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === '/admin';
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#e9f5f3] p-3 md:p-5">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[24px] border border-[#d2eae5] bg-[#edf8f6] shadow-[0_18px_48px_rgba(4,84,74,0.12)]">
        <div className="grid min-h-[860px] grid-cols-1 lg:grid-cols-[240px_1fr]">
          <aside className="border-b border-[#d1e8e3] bg-[#eef8f6] p-4 lg:border-b-0 lg:border-r">
            <div className="mb-8">
              <p className="text-2xl font-black text-[#1f775f]">FruitAdmin</p>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4f7f74]">Quản lý cửa hàng</p>
            </div>

            <nav className="space-y-1">
              {menuItems.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      active
                        ? 'flex items-center gap-3 rounded-xl bg-[#67dbc0] px-3 py-2.5 text-left text-sm font-semibold text-[#0f5f4d]'
                        : 'flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#38685e] transition hover:bg-[#dcf3ee]'
                    }
                  >
                    <span className="inline-block h-2 w-2 rounded-full bg-current" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-10 rounded-xl border border-[#d2e9e3] bg-white/80 p-3">
              <p className="text-sm font-semibold text-[#1f6e5a]">Admin User</p>
              <p className="text-xs text-[#5b7d73]">Quản lý hệ thống</p>
            </div>
          </aside>

          <main className="space-y-5 overflow-y-auto p-4 md:p-6">
            <section className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
              <div className="flex-1">{/* Header content will be placed by child */}</div>
              <AdminLogoutButton />
            </section>

            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
