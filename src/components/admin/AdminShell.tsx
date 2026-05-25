'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminLogoutButton } from './AdminLogoutButton';

const menuItems = [
  {
    href: '/admin',
    label: 'Tổng quan',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    href: '/admin/orders',
    label: 'Đơn hàng',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M6 6h15l-2 9H8L6 6Z" />
        <path d="M6 6V4h2" />
        <circle cx="9" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </svg>
    ),
  },
  {
    href: '/admin/inventory',
    label: 'Kho hàng',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M4 7 12 3l8 4v10l-8 4-8-4V7Z" />
        <path d="M12 3v18" />
        <path d="M4 7l8 4 8-4" />
      </svg>
    ),
  },
  {
    href: '/admin/customers',
    label: 'Khách hàng',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    href: '/admin/reports',
    label: 'Báo cáo',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 16V10" />
        <path d="M12 16V8" />
        <path d="M17 16V12" />
      </svg>
    ),
  },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading } = useAuth();
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isAuthenticated) {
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
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#4f7f74]">
                Quản lý cửa hàng
              </p>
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
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e6f7f1] text-[#176652]">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/admin/profile"
              className={`mt-10 flex items-center gap-3 rounded-xl border p-3 transition hover:bg-[#dcf3ee] ${pathname.startsWith('/admin/profile') ? 'border-[#2a8f76] bg-[#ecf6f4]' : 'border-[#d2e9e3] bg-white/80'}`}
            >
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#2a8f76] to-[#1f6658] text-base font-black text-white">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  (user?.name?.charAt(0) ?? 'A').toUpperCase()
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#1f6e5a]">
                  Admin User
                </p>
                <p className="text-xs text-[#5b7d73]">Quản lý hệ thống</p>
              </div>
            </Link>
          </aside>

          <main className="space-y-5 overflow-y-auto p-4 md:p-6">
            <section className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(5,76,68,0.08)]">
              <div className="flex-1">
                {/* Header content will be placed by child */}
              </div>
              <AdminLogoutButton />
            </section>

            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
