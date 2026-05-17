'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminProductSchema, type AdminProductFormValues } from '@/lib/schemas';

interface AdminAddProductProps {
  nextProductId: string;
  onClose: () => void;
  onSubmit: (data: AdminProductFormValues) => Promise<void> | void;
}

const DEFAULT_VALUES: AdminProductFormValues = {
  productId: '',
  productName: '',
  description: '',
  price: 0,
  stock: 0,
  origin: '',
  weight: '',
  imageUrl: '',
  status: 'normal',
  discountPercent: 0,
};

const DEFAULT_CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dxk6xlsre';
const DEFAULT_CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'tcchvknh';

export function AdminAddProduct({
  nextProductId,
  onClose,
  onSubmit,
}: AdminAddProductProps) {
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadMode, setUploadMode] = useState<'url' | 'file'>('url');
  const [selectedFileName, setSelectedFileName] = useState('');

  const form = useForm<any>({
    resolver: zodResolver(adminProductSchema) as any,
    defaultValues: DEFAULT_VALUES,
  });

  const imageUrl = useWatch({ control: form.control, name: 'imageUrl' });
  const watchedStatus = useWatch({ control: form.control, name: 'status' });
  const isSale = watchedStatus === 'Sale';

  useEffect(() => {
    form.setValue('productId', nextProductId || 'P001', {
      shouldValidate: true,
      shouldDirty: false,
    });
  }, [form, nextProductId]);

  // Reset discountPercent khi chuyển khỏi trạng thái Sale
  useEffect(() => {
    if (!isSale) {
      form.setValue('discountPercent', 0, { shouldValidate: false });
      form.clearErrors('discountPercent');
    }
  }, [isSale, form]);

  const handleUploadImage = async (file: File) => {
    const cloudName = DEFAULT_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = DEFAULT_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      setUploadError(
        'Thiếu cấu hình Cloudinary. Vui lòng thêm NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME và NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET.'
      );
      return;
    }

    if (!file.type.startsWith('image/')) {
      setUploadError('Chỉ hỗ trợ file ảnh.');
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setUploadError('File ảnh phải nhỏ hơn 5MB.');
      return;
    }

    setUploadError('');
    setIsUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', uploadPreset);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();
      if (!response.ok || !data.secure_url) {
        throw new Error(data?.error?.message || 'Upload ảnh thất bại');
      }

      form.setValue('imageUrl', data.secure_url, {
        shouldValidate: true,
        shouldDirty: true,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Không thể upload ảnh';
      setUploadError(message);
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSubmit = form.handleSubmit(
    async (values: AdminProductFormValues) => {
      setGeneralError('');
      setIsLoading(true);

      try {
        await onSubmit(values);
        form.reset(DEFAULT_VALUES);
        form.setValue('productId', nextProductId || 'P001', {
          shouldValidate: true,
          shouldDirty: false,
        });
      } catch (error) {
        const errorMsg =
          error instanceof Error ? error.message : 'Không thể thêm sản phẩm';
        setGeneralError(`❌ ${errorMsg}`);
      } finally {
        setIsLoading(false);
      }
    }
  );

  const fieldError = (name: keyof AdminProductFormValues) => {
    const message = form.formState.errors[name]?.message;
    return typeof message === 'string' ? message : undefined;
  };

  const inputClass = (name: keyof AdminProductFormValues) =>
    `w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
      fieldError(name)
        ? 'border-rose-500 focus:ring-rose-500'
        : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#123f36]">
            Thêm Sản Phẩm Mới
          </h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-gray-600"
            type="button"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {generalError && (
            <div className="rounded-lg border border-rose-300 bg-rose-50 p-3">
              <p className="text-sm font-medium text-rose-700">
                {generalError}
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            {/* Mã sản phẩm (auto) */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Mã Sản Phẩm{' '}
                <span className="text-xs text-gray-500">(Tự động)</span>
              </label>
              <input
                type="text"
                disabled
                placeholder="Tự động tạo"
                {...form.register('productId')}
                className="w-full cursor-not-allowed rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-sm text-gray-500 focus:outline-none"
              />
            </div>

            {/* Tên sản phẩm */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Tên Sản Phẩm{' '}
                {fieldError('productName') ? (
                  <span className="text-rose-600">*</span>
                ) : (
                  <span className="text-rose-500">*</span>
                )}
              </label>
              <input
                type="text"
                {...form.register('productName')}
                placeholder="vd: Táo đỏ"
                className={inputClass('productName')}
              />
              {fieldError('productName') && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  * {fieldError('productName')}
                </p>
              )}
            </div>
          </div>

          {/* Mô tả */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#123f36]">
              Mô Tả{' '}
              {fieldError('description') ? (
                <span className="text-rose-600">*</span>
              ) : (
                <span className="text-rose-500">*</span>
              )}
            </label>
            <textarea
              {...form.register('description')}
              placeholder="Nhập mô tả sản phẩm..."
              rows={3}
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                fieldError('description')
                  ? 'border-rose-500 focus:ring-rose-500'
                  : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
              }`}
            />
            {fieldError('description') && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                * {fieldError('description')}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Giá */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Giá (₫){' '}
                {fieldError('price') ? (
                  <span className="text-rose-600">*</span>
                ) : (
                  <span className="text-rose-500">*</span>
                )}
              </label>
              <input
                type="number"
                {...form.register('price')}
                placeholder="vd: 45000"
                className={inputClass('price')}
              />
              {fieldError('price') && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  * {fieldError('price')}
                </p>
              )}
            </div>

            {/* Số lượng */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Số Lượng Tồn{' '}
                {fieldError('stock') ? (
                  <span className="text-rose-600">*</span>
                ) : (
                  <span className="text-rose-500">*</span>
                )}
              </label>
              <input
                type="number"
                {...form.register('stock')}
                placeholder="vd: 100"
                className={inputClass('stock')}
              />
              {fieldError('stock') && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  * {fieldError('stock')}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Xuất xứ */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Xuất Xứ{' '}
                {fieldError('origin') ? (
                  <span className="text-rose-600">*</span>
                ) : (
                  <span className="text-rose-500">*</span>
                )}
              </label>
              <input
                type="text"
                {...form.register('origin')}
                placeholder="vd: Việt Nam"
                className={inputClass('origin')}
              />
              {fieldError('origin') && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  * {fieldError('origin')}
                </p>
              )}
            </div>

            {/* Trọng lượng */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Trọng Lượng/Đơn Vị{' '}
                {fieldError('weight') ? (
                  <span className="text-rose-600">*</span>
                ) : (
                  <span className="text-rose-500">*</span>
                )}
              </label>
              <input
                type="text"
                {...form.register('weight')}
                placeholder="vd: 1kg, 500g, 2 trái"
                className={inputClass('weight')}
              />
              {fieldError('weight') && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  * {fieldError('weight')}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Trạng thái */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Trạng Thái
              </label>
              <select
                {...form.register('status')}
                className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
              >
                <option value="normal">Bình thường</option>
                <option value="Hot">HOT</option>
                <option value="Sale">Sale</option>
                <option value="New">Mới nhất</option>
              </select>
            </div>

            {/* Phần trăm giảm giá */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Phần Trăm Giảm Giá (%)
                {isSale && (
                  <>
                    {' '}
                    {fieldError('discountPercent') ? (
                      <span className="text-rose-600">*</span>
                    ) : (
                      <span className="text-rose-500">*</span>
                    )}
                  </>
                )}
              </label>
              <input
                type="number"
                {...form.register('discountPercent')}
                placeholder={isSale ? 'vd: 10' : 'Chỉ áp dụng khi Sale'}
                min="1"
                max="100"
                disabled={!isSale}
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  !isSale
                    ? 'cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400'
                    : fieldError('discountPercent')
                      ? 'border-rose-500 focus:ring-rose-500'
                      : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {!isSale && (
                <p className="mt-1 text-xs text-gray-400">
                  Chọn trạng thái &quot;Sale&quot; để nhập phần trăm giảm giá.
                </p>
              )}
              {isSale && fieldError('discountPercent') && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  * {fieldError('discountPercent')}
                </p>
              )}
            </div>
          </div>

          {/* Ảnh sản phẩm */}
          <div className="rounded-xl border border-[#d7ebe6] p-4">
            <label className="mb-3 block text-sm font-semibold text-[#123f36]">
              Ảnh sản phẩm{' '}
              {fieldError('imageUrl') ? (
                <span className="text-rose-600">*</span>
              ) : (
                <span className="text-rose-500">*</span>
              )}
            </label>

            <div className="mb-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setUploadMode('url')}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                  uploadMode === 'url'
                    ? 'bg-[#2a8f76] text-white'
                    : 'bg-[#edf6f3] text-[#2a8f76]'
                }`}
              >
                Dán URL ảnh
              </button>
              <button
                type="button"
                onClick={() => setUploadMode('file')}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${
                  uploadMode === 'file'
                    ? 'bg-[#2a8f76] text-white'
                    : 'bg-[#edf6f3] text-[#2a8f76]'
                }`}
              >
                Upload từ máy tính
              </button>
            </div>

            {uploadMode === 'url' ? (
              <div>
                <input
                  type="text"
                  {...form.register('imageUrl')}
                  placeholder="https://example.com/image.jpg"
                  className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                    fieldError('imageUrl')
                      ? 'border-rose-500 focus:ring-rose-500'
                      : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                  }`}
                />
              </div>
            ) : (
              <div className="space-y-3">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#d7ebe6] bg-white px-3 py-2 text-sm hover:bg-[#f4fbf9]">
                  <span className="shrink-0 rounded-md bg-[#2a8f76] px-3 py-1 text-xs font-semibold text-white">
                    Chọn tệp trong máy
                  </span>
                  {selectedFileName && (
                    <span className="truncate text-[#63837b]">
                      {selectedFileName}
                    </span>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) {
                        setSelectedFileName(file.name);
                        void handleUploadImage(file);
                      }
                    }}
                  />
                </label>
                <p className="text-xs text-[#5d7f75]">
                  Upload trực tiếp lên Cloudinary bằng preset: tcchvknh
                </p>
                {isUploadingImage && (
                  <p className="text-xs font-semibold text-[#2a8f76]">
                    Đang upload ảnh...
                  </p>
                )}
                {uploadError && (
                  <p className="text-xs font-semibold text-rose-600">
                    {uploadError}
                  </p>
                )}
              </div>
            )}

            {fieldError('imageUrl') && (
              <p className="mt-2 text-xs font-medium text-rose-600">
                * {fieldError('imageUrl')}
              </p>
            )}
          </div>

          {imageUrl && (
            <div className="overflow-hidden rounded-xl border border-[#d7ebe6] bg-[#f8fffd]">
              <p className="px-3 pt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#5d7f75]">
                Xem trước ảnh
              </p>
              <div className="p-3">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="h-40 w-full rounded-lg object-cover"
                />
              </div>
            </div>
          )}

          <div className="mt-6 flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 rounded-lg border border-[#d7ebe6] px-4 py-2.5 text-sm font-semibold text-[#3a665d] hover:bg-[#ecf6f4] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={isLoading || isUploadingImage}
              className="flex-1 rounded-lg bg-[#2a8f76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#227861] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading
                ? '⏳ Đang thêm...'
                : isUploadingImage
                  ? '⏳ Đang upload ảnh...'
                  : 'Thêm Sản Phẩm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
