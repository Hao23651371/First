'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { adminProductSchema, type AdminProductFormValues } from '@/lib/schemas';

interface AdminAddProductProps {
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

export function AdminAddProduct({ onClose, onSubmit }: AdminAddProductProps) {
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<any>({
    resolver: zodResolver(adminProductSchema) as any,
    defaultValues: DEFAULT_VALUES,
  });

  const imageUrl = useWatch({ control: form.control, name: 'imageUrl' });

  useEffect(() => {
    const fetchNextProductId = async () => {
      try {
        const res = await fetch('/api/admin/products');
        const data = await res.json();
        form.setValue(
          'productId',
          res.ok && data.nextProductId ? data.nextProductId : 'P001',
          {
            shouldValidate: true,
            shouldDirty: false,
          }
        );
      } catch {
        form.setValue('productId', 'P001', {
          shouldValidate: true,
          shouldDirty: false,
        });
      }
    };

    void fetchNextProductId();
  }, [form]);

  const handleSubmit = form.handleSubmit(
    async (values: AdminProductFormValues) => {
      setGeneralError('');
      setIsLoading(true);

      try {
        await onSubmit(values);
        form.reset(DEFAULT_VALUES);

        const res = await fetch('/api/admin/products');
        const data = await res.json();
        form.setValue(
          'productId',
          res.ok && data.nextProductId ? data.nextProductId : 'P001',
          {
            shouldValidate: true,
            shouldDirty: false,
          }
        );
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

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Tên Sản Phẩm *
              </label>
              <input
                type="text"
                {...form.register('productName')}
                placeholder="vd: Táo đỏ"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  fieldError('productName')
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {fieldError('productName') && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldError('productName')}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#123f36]">
              Mô Tả
            </label>
            <textarea
              {...form.register('description')}
              placeholder="Nhập mô tả sản phẩm..."
              rows={3}
              className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Giá (₫) *
              </label>
              <input
                type="number"
                {...form.register('price')}
                placeholder="vd: 45000"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  fieldError('price')
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {fieldError('price') && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldError('price')}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Số Lượng Tồn *
              </label>
              <input
                type="number"
                {...form.register('stock')}
                placeholder="vd: 100"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  fieldError('stock')
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {fieldError('stock') && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldError('stock')}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Xuất Xứ
              </label>
              <input
                type="text"
                {...form.register('origin')}
                placeholder="vd: Việt Nam"
                className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Trọng Lượng/Đơn Vị
              </label>
              <input
                type="text"
                {...form.register('weight')}
                placeholder="vd: 1kg"
                className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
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

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#123f36]">
                Phần Trăm Giảm Giá (%)
              </label>
              <input
                type="number"
                {...form.register('discountPercent')}
                placeholder="vd: 10"
                min="0"
                max="100"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  fieldError('discountPercent')
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {fieldError('discountPercent') && (
                <p className="mt-1 text-xs text-rose-600">
                  {fieldError('discountPercent')}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#123f36]">
              URL Ảnh Sản Phẩm *
            </label>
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
            {fieldError('imageUrl') && (
              <p className="mt-1 text-xs text-rose-600">
                {fieldError('imageUrl')}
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
              disabled={isLoading}
              className="flex-1 rounded-lg bg-[#2a8f76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#227861] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? '⏳ Đang thêm...' : 'Thêm Sản Phẩm'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
