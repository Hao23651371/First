"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { FormEvent, useMemo, useState } from 'react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const registeredNotice = useMemo(() => {
    return searchParams.get('registered') === '1'
      ? 'Đăng ký thành công. Hãy đăng nhập bằng email đã đăng ký.'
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

      const payload = (await response.json()) as {
        message?: string;
        token?: string;
        user?: { id: string; name: string; role: 'user' | 'admin' };
      };

      if (!response.ok || !payload.token) {
        setError(payload.message ?? 'Đăng nhập thất bại.');
        return;
      }

      localStorage.setItem('demo_token', payload.token);
      if (payload.user) {
        localStorage.setItem('demo_user', JSON.stringify(payload.user));
        localStorage.setItem('demo_role', payload.user.role);
        if (payload.user.role === 'admin') {
          router.push('/admin');
        } else {
          router.push('/');
        }
      }
    } catch {
      setError('Không thể kết nối đến máy chủ. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthSplitLayout
      imageSrc="https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=1200&q=80"
      badge="100% Tươi Ngon & Tự Nhiên"
      title="Đăng nhập để tiếp tục"
      description="Khám phá trái cây chất lượng cao và mua sắm nhanh hơn với tài khoản của bạn."
    >
      <div className="w-full max-w-[420px] rounded-2xl bg-white p-7 shadow-sm sm:p-8">
        <div className="mb-8 grid grid-cols-2 border-b border-neutral-200 text-center text-lg font-semibold">
          <span className="border-b-2 border-orange-600 pb-3 text-orange-600">Đăng Nhập</span>
          <Link href="/register" className="pb-3 text-neutral-500 transition hover:text-orange-600">
            Đăng Ký
          </Link>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="text"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-orange-500"
              placeholder="Nhập email"
              autoComplete="username"
            />
          </label>

          <label className="block text-sm font-medium text-neutral-700">
            Mật khẩu
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-orange-500"
              placeholder="Nhập mật khẩu"
              autoComplete="current-password"
            />
          </label>

          {registeredNotice && (
            <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{registeredNotice}</p>
          )}

          {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <p className="text-xs text-neutral-500">Đăng nhập bằng email đã có trong database.</p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#c45326] px-4 py-3 text-lg font-semibold text-white transition hover:bg-[#a94822] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Đang đăng nhập...' : 'Đăng Nhập Ngay'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-neutral-500">
          Chưa có tài khoản?{' '}
          <Link href="/register" className="font-semibold text-orange-600 hover:text-orange-700">
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}