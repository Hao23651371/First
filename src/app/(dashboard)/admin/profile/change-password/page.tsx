'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';

type FieldErrors = {
  oldPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
};

export default function ChangePasswordPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!form.oldPassword) errors.oldPassword = 'Vui lòng nhập mật khẩu cũ.';
    if (!form.newPassword) errors.newPassword = 'Vui lòng nhập mật khẩu mới.';
    else if (form.newPassword.length < 6)
      errors.newPassword = 'Mật khẩu mới phải có ít nhất 6 ký tự.';
    else if (form.newPassword === form.oldPassword)
      errors.newPassword = 'Mật khẩu mới phải khác mật khẩu cũ.';
    if (!form.confirmPassword)
      errors.confirmPassword = 'Vui lòng xác nhận mật khẩu mới.';
    else if (form.confirmPassword !== form.newPassword)
      errors.confirmPassword = 'Xác nhận mật khẩu không khớp.';
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);
    setFieldErrors({});

    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          oldPassword: form.oldPassword,
          newPassword: form.newPassword,
        }),
      });

      const payload = (await res.json()) as {
        message?: string;
        field?: string;
      };

      if (!res.ok) {
        if (
          payload.field === 'oldPassword' ||
          payload.field === 'newPassword'
        ) {
          setFieldErrors({ [payload.field]: payload.message });
        } else {
          setFieldErrors({ oldPassword: payload.message ?? 'Có lỗi xảy ra.' });
        }
        return;
      }

      setSuccess(true);
      setForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch {
      setFieldErrors({ oldPassword: 'Không thể kết nối đến máy chủ.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.push('/admin/profile')}
            className="flex items-center gap-1.5 rounded-full border border-[#d7ebe6] px-3 py-1.5 text-xs font-semibold text-[#2a8f76] transition hover:bg-[#ecf6f4]"
          >
            ← Quay lại
          </button>
          <h1 className="text-2xl font-black text-[#123f36]">Đổi mật khẩu</h1>
        </div>
        <p className="text-sm text-[#63837b]">
          Nhập mật khẩu cũ và mật khẩu mới để cập nhật bảo mật tài khoản.
        </p>
      </div>

      <div className="mx-auto max-w-md">
        <section className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(5,76,68,0.08)]">
          {success && (
            <div className="mb-5 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <span className="text-2xl">✅</span>
              <div>
                <p className="font-semibold text-emerald-700">
                  Đổi mật khẩu thành công!
                </p>
                <p className="text-sm text-emerald-600">
                  Mật khẩu của bạn đã được cập nhật.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Old Password */}
            <div>
              <label className="block text-sm font-semibold text-[#1f6658]">
                Mật khẩu cũ
              </label>
              <input
                type="password"
                name="oldPassword"
                value={form.oldPassword}
                onChange={handleChange}
                placeholder="Nhập mật khẩu hiện tại"
                className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-[#2a8f76]/20 ${
                  fieldErrors.oldPassword
                    ? 'border-red-400 bg-red-50 focus:border-red-400'
                    : 'border-[#d7ebe6] bg-[#f7fbfa] focus:border-[#2a8f76]'
                }`}
              />
              {fieldErrors.oldPassword && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {fieldErrors.oldPassword}
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-semibold text-[#1f6658]">
                Mật khẩu mới
              </label>
              <input
                type="password"
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                placeholder="Tối thiểu 6 ký tự"
                className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-[#2a8f76]/20 ${
                  fieldErrors.newPassword
                    ? 'border-red-400 bg-red-50 focus:border-red-400'
                    : 'border-[#d7ebe6] bg-[#f7fbfa] focus:border-[#2a8f76]'
                }`}
              />
              {fieldErrors.newPassword && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {fieldErrors.newPassword}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-[#1f6658]">
                Xác nhận mật khẩu mới
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Nhập lại mật khẩu mới"
                className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-[#2a8f76]/20 ${
                  fieldErrors.confirmPassword
                    ? 'border-red-400 bg-red-50 focus:border-red-400'
                    : 'border-[#d7ebe6] bg-[#f7fbfa] focus:border-[#2a8f76]'
                }`}
              />
              {fieldErrors.confirmPassword && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {fieldErrors.confirmPassword}
                </p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => router.push('/admin/profile')}
                className="flex-1 rounded-full border border-[#d7ebe6] py-3 text-sm font-semibold text-[#2a8f76] transition hover:bg-[#ecf6f4]"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-full bg-[#2a8f76] py-3 text-sm font-semibold text-white transition hover:bg-[#227861] disabled:cursor-not-allowed disabled:opacity-60 active:scale-95"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Đang xử lý...
                  </span>
                ) : (
                  'Xác nhận đổi mật khẩu'
                )}
              </button>
            </div>
          </form>
        </section>
      </div>
    </AdminShell>
  );
}
