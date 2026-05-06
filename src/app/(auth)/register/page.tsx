'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { registerSchema, type RegisterFormValues } from '@/lib/schemas';

export default function RegisterPage() {
  const router = useRouter();

  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setServerError(null);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        message?: string;
        user?: { role?: 'admin' | 'user' };
      };

      if (!response.ok) {
        setServerError(payload.message ?? 'Đăng ký thất bại.');
        return;
      }

      router.replace(payload.user?.role === 'admin' ? '/admin' : '/account');
      router.refresh();
    } catch {
      setServerError('Không thể kết nối đến máy chủ. Vui lòng thử lại.');
    }
  });

  return (
    <AuthSplitLayout
      imageSrc="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=1200&q=80"
      badge="100% Tươi Ngon & Tự Nhiên"
      title="Chào mừng bạn đến với Fresh Fruit"
      description="Đăng ký để lưu đơn hàng, theo dõi khuyến mãi và nhận ưu đãi dành riêng cho thành viên."
    >
      <div className="w-full max-w-[460px] rounded-2xl bg-white p-7 shadow-sm sm:p-8">
        <div className="mb-8 grid grid-cols-2 border-b border-neutral-200 text-center text-lg font-semibold">
          <Link
            href="/login"
            className="pb-3 text-neutral-500 transition hover:text-amber-600"
          >
            Đăng Nhập
          </Link>
          <span className="border-b-2 border-amber-600 pb-3 text-amber-600">
            Đăng Ký
          </span>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Họ và tên
            <input
              type="text"
              {...form.register('fullName')}
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="VD: Nguyễn Văn A"
            />
            {form.formState.errors.fullName && (
              <span className="mt-1 block text-xs text-red-600">
                {form.formState.errors.fullName.message}
              </span>
            )}
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-neutral-700">
              Số điện thoại
              <input
                type="tel"
                {...form.register('phone')}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
                placeholder="09xxxx"
              />
              {form.formState.errors.phone && (
                <span className="mt-1 block text-xs text-red-600">
                  {form.formState.errors.phone.message}
                </span>
              )}
            </label>

            <label className="block text-sm font-medium text-neutral-700">
              Email
              <input
                type="email"
                {...form.register('email')}
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
                placeholder="abc@gmail.com"
              />
              {form.formState.errors.email && (
                <span className="mt-1 block text-xs text-red-600">
                  {form.formState.errors.email.message}
                </span>
              )}
            </label>
          </div>

          <label className="block text-sm font-medium text-neutral-700">
            Mật khẩu
            <input
              type="password"
              {...form.register('password')}
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="Tạo mật khẩu"
              autoComplete="new-password"
            />
            {form.formState.errors.password && (
              <span className="mt-1 block text-xs text-red-600">
                {form.formState.errors.password.message}
              </span>
            )}
          </label>

          <label className="block text-sm font-medium text-neutral-700">
            Xác nhận mật khẩu
            <input
              type="password"
              {...form.register('confirmPassword')}
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="Nhập lại mật khẩu"
              autoComplete="new-password"
            />
            {form.formState.errors.confirmPassword && (
              <span className="mt-1 block text-xs text-red-600">
                {form.formState.errors.confirmPassword.message}
              </span>
            )}
          </label>

          {serverError && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={form.formState.isSubmitting}
            className="w-full rounded-xl bg-[#c79f58] px-4 py-3 text-lg font-semibold text-white transition hover:bg-[#ae8948] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {form.formState.isSubmitting ? 'Đang xử lý...' : 'Đăng Ký Ngay'}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-neutral-500">
          Đã có tài khoản?{' '}
          <Link
            href="/login"
            className="font-semibold text-amber-600 hover:text-amber-700"
          >
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}
