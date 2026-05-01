'use client';

import { useState } from 'react';

interface FormData {
  productId: string;
  productName: string;
  description: string;
  price: number | '';
  stock: number | '';
  origin: string;
  weight: string;
  imageUrl: string;
  status: 'Hot' | 'Sale' | 'New' | 'normal';
  discountPercent: number | '';
}

interface AdminAddProductProps {
  onClose: () => void;
  onSubmit: (data: FormData) => void;
}

export function AdminAddProduct({ onClose, onSubmit }: AdminAddProductProps) {
  const [formData, setFormData] = useState<FormData>({
    productId: '',
    productName: '',
    description: '',
    price: '',
    stock: '',
    origin: '',
    weight: '',
    imageUrl: '',
    status: 'normal',
    discountPercent: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const key = name as keyof FormData;

    if (name === 'price' || name === 'stock' || name === 'discountPercent') {
      setFormData((prev) => ({
        ...prev,
        [key]: value === '' ? '' : Number(value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [key]: value,
      }));
    }

    if (errors[key]) {
      setErrors((prev) => ({
        ...prev,
        [key]: '',
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.productId.trim()) newErrors.productId = 'Mã sản phẩm không được để trống';
    if (!formData.productName.trim()) newErrors.productName = 'Tên sản phẩm không được để trống';
    if (formData.price === '' || formData.price <= 0) newErrors.price = 'Giá phải lớn hơn 0';
    if (formData.stock === '' || formData.stock < 0) newErrors.stock = 'Số lượng không được âm';
    if (!formData.origin.trim()) newErrors.origin = 'Xuất xứ không được để trống';
    if (!formData.weight.trim()) newErrors.weight = 'Trọng lượng/Đơn vị không được để trống';
    if (formData.discountPercent !== '' && (formData.discountPercent < 0 || formData.discountPercent > 100)) {
      newErrors.discountPercent = 'Phần trăm giảm giá phải từ 0-100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit(formData);
    setFormData({
      productId: '',
      productName: '',
      description: '',
      price: '',
      stock: '',
      origin: '',
      weight: '',
      imageUrl: '',
      status: 'normal',
      discountPercent: '',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#123f36]">Thêm Sản Phẩm Mới</h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-gray-600"
            type="button"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Mã sản phẩm và Tên sản phẩm */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Mã Sản Phẩm *
              </label>
              <input
                type="text"
                name="productId"
                value={formData.productId}
                onChange={handleChange}
                placeholder="vd: P001"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  errors.productId
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {errors.productId && <p className="mt-1 text-xs text-rose-600">{errors.productId}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Tên Sản Phẩm *
              </label>
              <input
                type="text"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder="vd: Táo đỏ"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  errors.productName
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {errors.productName && <p className="mt-1 text-xs text-rose-600">{errors.productName}</p>}
            </div>
          </div>

          {/* Mô tả */}
          <div>
            <label className="block text-sm font-semibold text-[#123f36] mb-2">
              Mô Tả
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Nhập mô tả sản phẩm..."
              rows={3}
              className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
            />
          </div>

          {/* Giá và Số lượng */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Giá (₫) *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="vd: 45000"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  errors.price
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {errors.price && <p className="mt-1 text-xs text-rose-600">{errors.price}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Số Lượng Tồn *
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="vd: 100"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  errors.stock
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {errors.stock && <p className="mt-1 text-xs text-rose-600">{errors.stock}</p>}
            </div>
          </div>

          {/* Xuất xứ và Trọng lượng */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Xuất Xứ *
              </label>
              <input
                type="text"
                name="origin"
                value={formData.origin}
                onChange={handleChange}
                placeholder="vd: Việt Nam"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  errors.origin
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {errors.origin && <p className="mt-1 text-xs text-rose-600">{errors.origin}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Trọng Lượng/Đơn Vị *
              </label>
              <input
                type="text"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                placeholder="vd: 1kg"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  errors.weight
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {errors.weight && <p className="mt-1 text-xs text-rose-600">{errors.weight}</p>}
            </div>
          </div>

          {/* Trạng thái và Giảm giá */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Trạng Thái
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
              >
                <option value="normal">Bình thường</option>
                <option value="Hot">HOT</option>
                <option value="Sale">Sale</option>
                <option value="New">Mới nhất</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#123f36] mb-2">
                Phần Trăm Giảm Giá (%)
              </label>
              <input
                type="number"
                name="discountPercent"
                value={formData.discountPercent}
                onChange={handleChange}
                placeholder="vd: 10"
                min="0"
                max="100"
                className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                  errors.discountPercent
                    ? 'border-rose-500 focus:ring-rose-500'
                    : 'border-[#d7ebe6] focus:ring-[#2a8f76]'
                }`}
              />
              {errors.discountPercent && <p className="mt-1 text-xs text-rose-600">{errors.discountPercent}</p>}
            </div>
          </div>

          {/* URL Ảnh */}
          <div>
            <label className="block text-sm font-semibold text-[#123f36] mb-2">
              URL Ảnh Sản Phẩm
            </label>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-[#d7ebe6] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#2a8f76]"
            />
          </div>

          {/* Nút hành động */}
          <div className="mt-6 flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-[#d7ebe6] px-4 py-2.5 text-sm font-semibold text-[#3a665d] hover:bg-[#ecf6f4]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-[#2a8f76] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#227861]"
            >
              Thêm Sản Phẩm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
