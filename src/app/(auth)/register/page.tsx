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
      setError('Vui long nhap day du thong tin.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Xac nhan mat khau khong khop.');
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
      badge="100% Tuoi Ngon & Tu Nhien"
      title="Chao mung ban den voi Fresh Fruit"
      description="Dang ky de luu don hang, theo doi khuyen mai va nhan uu dai danh rieng cho thanh vien."
    >
      <div className="w-full max-w-[460px] rounded-2xl bg-white p-7 shadow-sm sm:p-8">
        <div className="mb-8 grid grid-cols-2 border-b border-neutral-200 text-center text-lg font-semibold">
          <Link href="/login" className="pb-3 text-neutral-500 transition hover:text-amber-600">
            Dang Nhap
          </Link>
          <span className="border-b-2 border-amber-600 pb-3 text-amber-600">Dang Ky</span>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-neutral-700">
            Ho va ten
            <input
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              type="text"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="VD: Nguyen Van A"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-neutral-700">
              So dien thoai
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
            Mat khau
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="Tao mat khau"
              autoComplete="new-password"
            />
          </label>

          <label className="block text-sm font-medium text-neutral-700">
            Xac nhan mat khau
            <input
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              type="password"
              className="mt-2 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 outline-none transition focus:border-amber-500"
              placeholder="Nhap lai mat khau"
              autoComplete="new-password"
            />
          </label>

          {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-[#c79f58] px-4 py-3 text-lg font-semibold text-white transition hover:bg-[#ae8948] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Dang xu ly...' : 'Dang Ky Ngay'}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-neutral-500">
          Da co tai khoan?{' '}
          <Link href="/login" className="font-semibold text-amber-600 hover:text-amber-700">
            Dang nhap ngay
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}