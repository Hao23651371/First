'use client';

import { useEffect, useRef, useState } from 'react';

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dxk6xlsre';
const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'tcchvknh';

type Props = {
  currentAvatar?: string | null;
  fallbackLetter?: string;
  apiEndpoint: string; // '/api/admin/profile/avatar' | '/api/users/me/avatar'
  size?: 'md' | 'lg';
  onSuccess?: (url: string) => void;
};

export function AvatarUpload({
  currentAvatar,
  fallbackLetter = 'A',
  apiEndpoint,
  size = 'lg',
  onSuccess,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [avatar, setAvatar] = useState<string | null>(currentAvatar ?? null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync khi useAuth load xong (currentAvatar từ undefined → URL thật)
  useEffect(() => {
    if (currentAvatar) setAvatar(currentAvatar);
  }, [currentAvatar]);

  const sizeClass = size === 'lg' ? 'h-24 w-24 text-4xl' : 'h-16 w-16 text-2xl';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Chỉ hỗ trợ file ảnh.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File ảnh phải nhỏ hơn 5MB.');
      return;
    }

    setError(null);
    setUploading(true);

    try {
      // 1. Upload lên Cloudinary
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: formData }
      );
      const cloudData = (await cloudRes.json()) as {
        secure_url?: string;
        error?: { message?: string };
      };

      if (!cloudRes.ok || !cloudData.secure_url) {
        throw new Error(cloudData.error?.message ?? 'Upload ảnh thất bại.');
      }

      const avatarUrl = cloudData.secure_url;

      // 2. Lưu URL vào MongoDB
      const saveRes = await fetch(apiEndpoint, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ avatarUrl }),
      });

      if (!saveRes.ok) {
        const errData = (await saveRes.json().catch(() => ({}))) as {
          message?: string;
        };
        throw new Error(errData.message ?? 'Không thể lưu avatar.');
      }

      setAvatar(avatarUrl);
      onSuccess?.(avatarUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi không xác định.');
    } finally {
      setUploading(false);
      // reset input để có thể chọn lại cùng file
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="group relative cursor-pointer overflow-hidden rounded-full focus:outline-none focus:ring-2 focus:ring-[#2a8f76] focus:ring-offset-2 disabled:cursor-not-allowed"
        title="Bấm để đổi ảnh đại diện"
      >
        {/* Avatar image or initials */}
        <div
          className={`${sizeClass} flex items-center justify-center rounded-full bg-gradient-to-br from-[#2a8f76] to-[#1f6658] font-black text-white`}
        >
          {avatar ? (
            <img
              src={avatar}
              alt="Avatar"
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            fallbackLetter.charAt(0).toUpperCase()
          )}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
          {uploading ? (
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <>
              <span className="text-lg text-white">📷</span>
              <span className="mt-0.5 text-[10px] font-semibold text-white">
                Đổi ảnh
              </span>
            </>
          )}
        </div>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      {error && (
        <p className="text-center text-xs font-medium text-red-600">{error}</p>
      )}
      {uploading && <p className="text-xs text-[#2a8f76]">Đang tải lên...</p>}
    </div>
  );
}
