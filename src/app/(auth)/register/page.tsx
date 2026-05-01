"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!fullName || !phone || !email || !password || !confirmPassword) {
      setError('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Xác nhận mật khẩu không khớp.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/login?registered=1');
    }, 500);
  };

  return (
    <AuthSplitLayout
      imageSrc="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=1200&q=80"
      badge="100% Tươi Ngon & Tự Nhiên"
      title="Chào mừng bạn đến với Fresh Fruit"
      description="Đăng ký để lưu đơn hàng, theo dõi khuyến mãi và nhận ưu đãi dành riêng cho thành viên."
    >
      <div className="w-full max-w-[460px] rounded-2xl bg-white p-7 shadow-sm sm:p-8">
        <div className="mb-8 grid grid-cols-2 border-b border-neutral-200 text-center text-lg font-semibold">
          <Link href="/login" className="pb-3 text-neutral-500 transition hover:text-amber-600">
            Đăng Nhập
          </Link>
          <span className="border-b-2 border-amber-600 pb-3 text-amber-600">Đăng Ký</span>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Họ và tên
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              type="text"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="VD: Nguyễn Văn A"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-neutral-700">
              Số điện thoại
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                type="tel"
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
                placeholder="09xxxx"
              />
            </label>

            <label className="block text-sm font-medium text-neutral-700">
              Email
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
                placeholder="abc@gmail.com"
              />
            </label>
          </div>

          <label className="block text-sm font-medium text-neutral-700">
            Mật khẩu
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="Tạo mật khẩu"
              autoComplete="new-password"
            />
          </label>

          <label className="block text-sm font-medium text-neutral-700">
            Xác nhận mật khẩu
            <input
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="Nhập lại mật khẩu"
              autoComplete="new-password"
            />
          </label>

          {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#c79f58] px-4 py-3 text-lg font-semibold text-white transition hover:bg-[#ae8948] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Đang xử lý...' : 'Đăng Ký Ngay'}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-neutral-500">
          Đã có tài khoản?{' '}
          <Link href="/login" className="font-semibold text-amber-600 hover:text-amber-700">
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}