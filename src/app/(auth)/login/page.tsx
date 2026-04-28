"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useMemo, useState } from 'react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const registeredNotice = useMemo(() => {
    return searchParams.get('registered') === '1'
      ? 'Dang ky thanh cong. Hay dang nhap voi tai khoan demo: User (email 1, mat khau 1) hoac Admin (email 2, mat khau 2).'
      : null;
  }, [searchParams]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

<<<<<<< HEAD
      const payload = (await response.json()) as {
        message?: string;
        token?: string;
        user?: {
          role?: 'user' | 'admin';
        };
=======
      const payload = (await response.json()) as { 
        message?: string; 
        token?: string;
        user?: { id: string; name: string; role: string };
>>>>>>> 792a56d (feat: implement complete auth system with user/admin roles)
      };

      if (!response.ok || !payload.token) {
        setError(payload.message ?? 'Dang nhap that bai.');
        return;
      }

      localStorage.setItem('demo_token', payload.token);
<<<<<<< HEAD
      const role = payload.user?.role ?? 'user';
      localStorage.setItem('demo_role', role);

      router.push(role === 'admin' ? '/admin' : '/');
=======
      if (payload.user) {
        localStorage.setItem('demo_user', JSON.stringify(payload.user));
        // Redirect based on role
        if (payload.user.role === 'admin') {
          router.push('/admin');
        } else {
          router.push('/');
        }
      }
>>>>>>> 792a56d (feat: implement complete auth system with user/admin roles)
    } catch {
      setError('Khong the ket noi den may chu. Vui long thu lai.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthSplitLayout
      imageSrc="https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=1200&q=80"
      badge="100% Tuoi Ngon & Tu Nhien"
      title="Dang nhap de tiep tuc"
      description="Kham pha trai cay chat luong cao va mua sam nhanh hon voi tai khoan cua ban."
    >
      <div className="w-full max-w-[420px] rounded-2xl bg-white p-7 shadow-sm sm:p-8">
        <div className="mb-8 grid grid-cols-2 border-b border-neutral-200 text-center text-lg font-semibold">
          <span className="border-b-2 border-orange-600 pb-3 text-orange-600">Dang Nhap</span>
          <Link href="/register" className="pb-3 text-neutral-500 transition hover:text-orange-600">
            Dang Ky
          </Link>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Email hoac So dien thoai
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="text"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-orange-500"
              placeholder="Nhap email hoac so dien thoai"
              autoComplete="username"
            />
          </label>

          <label className="block text-sm font-medium text-neutral-700">
            Mat khau
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-orange-500"
              placeholder="Nhap mat khau"
              autoComplete="current-password"
            />
          </label>

          {registeredNotice && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{registeredNotice}</p>
          )}

          {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

<<<<<<< HEAD
          <p className="text-xs text-neutral-500">Tai khoan user: email/sdt = 1, mat khau = 1</p>
          <p className="text-xs text-neutral-500">Tai khoan admin: email/sdt = 2, mat khau = 2</p>
=======
          <p className="text-xs text-neutral-500">Demo: User (email 1, mat khau 1) | Admin (email 2, mat khau 2)</p>
>>>>>>> 792a56d (feat: implement complete auth system with user/admin roles)

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#c45326] px-4 py-3 text-lg font-semibold text-white transition hover:bg-[#a94822] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Dang dang nhap...' : 'Dang Nhap Ngay'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-neutral-500">
          Chua co tai khoan?{' '}
          <Link href="/register" className="font-semibold text-orange-600 hover:text-orange-700">
            Dang ky ngay
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}