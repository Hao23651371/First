'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { AdminShell } from '@/components/admin/AdminShell';
import { AvatarUpload } from '@/components/AvatarUpload';

type FormData = { fullName: string; email: string; phone: string };
type FieldErrors = Partial<FormData>;

export default function AdminProfilePage() {
  const router = useRouter();
  const { user, refetchAuth } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [form, setForm] = useState<FormData>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  });
  // Track original to restore on cancel
  const [original, setOriginal] = useState<FormData>({
    fullName: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  });

  const handleEdit = () => {
    const current: FormData = {
      fullName: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
    };
    setForm(current);
    setOriginal(current);
    setFieldErrors({});
    setSaveSuccess(false);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setForm(original);
    setFieldErrors({});
    setIsEditing(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    setSaveSuccess(false);
  };

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!form.fullName.trim())
      errors.fullName = 'Họ và tên không được để trống.';
    else if (form.fullName.trim().length < 2)
      errors.fullName = 'Họ và tên phải có ít nhất 2 ký tự.';
    if (!form.email.trim()) errors.email = 'Email không được để trống.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      errors.email = 'Email không hợp lệ.';
    if (form.phone && !/^0\d{9}$/.test(form.phone.trim()))
      errors.phone = 'Số điện thoại phải gồm 10 chữ số, bắt đầu bằng 0.';
    return errors;
  };

  const handleSave = async () => {
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);
    setFieldErrors({});

    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
        }),
      });

      const payload = (await res.json()) as {
        message?: string;
        field?: string;
      };

      if (!res.ok) {
        if (payload.field) {
          setFieldErrors({ [payload.field]: payload.message });
        } else {
          setFieldErrors({ fullName: payload.message ?? 'Có lỗi xảy ra.' });
        }
        return;
      }

      setSaveSuccess(true);
      setIsEditing(false);
      setOriginal({ ...form });
      void refetchAuth();
    } catch {
      setFieldErrors({ fullName: 'Không thể kết nối đến máy chủ.' });
    } finally {
      setLoading(false);
    }
  };

  const displayName = isEditing
    ? form.fullName
    : original.fullName || user?.name || 'Admin';
  const displayEmail = isEditing
    ? form.email
    : original.email || user?.email || '—';
  const displayPhone = isEditing
    ? form.phone
    : original.phone || user?.phone || '';

  const fields: {
    key: keyof FormData;
    label: string;
    placeholder: string;
    type?: string;
  }[] = [
    { key: 'fullName', label: 'Họ và tên', placeholder: 'Nhập họ và tên' },
    { key: 'email', label: 'Email', placeholder: 'Nhập email', type: 'email' },
    { key: 'phone', label: 'Số điện thoại', placeholder: 'VD: 0912345678' },
  ];

  return (
    <AdminShell>
      <div className="space-y-2">
        <h1 className="text-2xl font-black text-[#123f36]">
          Thông tin quản trị viên
        </h1>
        <p className="text-sm text-[#63837b]">
          Xem và quản lý thông tin tài khoản admin.
        </p>
      </div>

      {saveSuccess && (
        <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3">
          <span className="text-xl">✅</span>
          <p className="text-sm font-semibold text-emerald-700">
            Cập nhật thông tin thành công!
          </p>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-[1fr_1.4fr]">
        {/* Avatar card */}
        <section className="flex flex-col items-center gap-4 rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(5,76,68,0.08)]">
          <AvatarUpload
            currentAvatar={user?.avatar}
            fallbackLetter={displayName.charAt(0) || 'A'}
            apiEndpoint="/api/admin/profile/avatar"
            size="lg"
            onSuccess={() => void refetchAuth()}
          />
          <div className="text-center">
            <p className="text-[10px] font-medium text-[#7f9d95]">
              Bấm vào ảnh để đổi avatar
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#2a8f76]">
              Quản trị viên
            </p>
            <h2 className="mt-1 text-xl font-black text-[#123f36]">
              {displayName}
            </h2>
          </div>

          {/* Edit / Save / Cancel buttons */}
          <div className="flex w-full gap-2 pt-1">
            {!isEditing ? (
              <button
                type="button"
                onClick={handleEdit}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#d7ebe6] bg-[#f7fbfa] py-2.5 text-sm font-semibold text-[#2a8f76] transition hover:bg-[#ecf6f4]"
              >
                ✏️ Chỉnh sửa
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={loading}
                  className="flex-1 rounded-full border border-[#d7ebe6] py-2.5 text-sm font-semibold text-[#63837b] transition hover:bg-[#f5f5f5] disabled:opacity-50"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 rounded-full bg-[#2a8f76] py-2.5 text-sm font-semibold text-white transition hover:bg-[#227861] disabled:opacity-60 active:scale-95"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-1.5">
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Lưu...
                    </span>
                  ) : (
                    '💾 Lưu'
                  )}
                </button>
              </>
            )}
          </div>
        </section>

        {/* Info / Edit form */}
        <section className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(5,76,68,0.08)]">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7f9d95]">
              Chi tiết tài khoản
            </p>
            {isEditing && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                Đang chỉnh sửa
              </span>
            )}
          </div>

          <div className="space-y-4">
            {fields.map(({ key, label, placeholder, type }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-[#7f9d95]">
                  {label}
                </label>
                {isEditing ? (
                  <>
                    <input
                      type={type ?? 'text'}
                      name={key}
                      value={form[key]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      className={`mt-1.5 w-full rounded-2xl border px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-[#2a8f76]/20 ${
                        fieldErrors[key]
                          ? 'border-red-400 bg-red-50 focus:border-red-400'
                          : 'border-[#d7ebe6] bg-[#f7fbfa] focus:border-[#2a8f76]'
                      }`}
                    />
                    {fieldErrors[key] && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors[key]}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="mt-1.5 flex items-center gap-3 rounded-2xl border border-[#e2f1ed] bg-[#f7fbfa] px-4 py-2.5">
                    <p className="text-sm font-semibold text-[#1f6658]">
                      {key === 'fullName'
                        ? displayName
                        : key === 'email'
                          ? displayEmail
                          : displayPhone || '—'}
                    </p>
                  </div>
                )}
              </div>
            ))}

            {/* Role — always readonly */}
            <div>
              <label className="block text-xs font-semibold text-[#7f9d95]">
                Vai trò
              </label>
              <div className="mt-1.5 flex items-center gap-3 rounded-2xl border border-[#e2f1ed] bg-[#f7fbfa] px-4 py-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  🔑 Quản trị viên
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Change Password */}
      <section className="rounded-3xl bg-white p-6 shadow-[0_10px_30px_rgba(5,76,68,0.08)]">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-[#123f36]">Bảo mật tài khoản</p>
            <p className="mt-0.5 text-sm text-[#63837b]">
              Thay đổi mật khẩu định kỳ để bảo vệ tài khoản của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push('/admin/profile/change-password')}
            className="rounded-full bg-[#2a8f76] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#227861] active:scale-95"
          >
            Đổi mật khẩu
          </button>
        </div>
      </section>
    </AdminShell>
  );
}
