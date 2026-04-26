'use client';

import { SiteShell } from '@/components/user/SiteShell';
import { ProductCard } from '@/components/user/ProductCard';
import { PRODUCTS_MOCK } from '@/utils/mockData';
import { useState } from 'react';

const categoryOptions = [
  { value: 'all', label: 'Tất cả' },
  { value: 'tropical', label: 'Trái Cây Nhiệt Đới' },
  { value: 'citrus', label: 'Trái Cây Có Múi' },
  { value: 'berries', label: 'Quả Mọng (Berries)' },
  { value: 'melon', label: 'Dưa & Bí' },
  { value: 'imported', label: 'Trái Cây Nhập Khẩu' },
] as const;

const pricePoints = [
  { value: '0', label: '0đ' },
  { value: '30000', label: '30.000đ' },
  { value: '50000', label: '50.000đ' },
  { value: '80000', label: '80.000đ' },
  { value: '100000', label: '100.000đ' },
  { value: '150000', label: '150.000đ' },
] as const;

const specialOptions = [
  { value: 'sale', label: 'Đang Khuyến Mãi' },
  { value: 'new', label: 'Hàng Mới Về' },
  { value: 'organic', label: 'Organic' },
] as const;

const CATEGORY_DISPLAY: Record<NonNullable<(typeof categoryOptions)[number]['value']>, string> = {
  all: 'TẤT CẢ SẢN PHẨM',
  tropical: 'TRÁI CÂY NHIỆT ĐỚI',
  citrus: 'TRÁI CÂY CÓ MÚI',
  berries: 'QUẢ MỌNG (BERRIES)',
  melon: 'DƯA & BÍ',
  imported: 'TRÁI CÂY NHẬP KHẨU',
};

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categoryOptions)[number]['value']>('all');
  const [draftMinPrice, setDraftMinPrice] = useState<string>('');
  const [draftMaxPrice, setDraftMaxPrice] = useState<string>('');
  const [appliedMinPrice, setAppliedMinPrice] = useState<number>(0);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number>(150000);
  const [selectedSpecial, setSelectedSpecial] = useState<'' | 'sale' | 'new' | 'organic'>('');

  const effectiveMinPrice = Math.min(appliedMinPrice, appliedMaxPrice);
  const effectiveMaxPrice = Math.max(appliedMinPrice, appliedMaxPrice);

  const filteredProducts = PRODUCTS_MOCK.filter(
    (product) =>
      (selectedCategory === 'all' || product.category === selectedCategory) &&
      product.price >= effectiveMinPrice &&
      product.price <= effectiveMaxPrice &&
      (selectedSpecial === '' ||
        (selectedSpecial === 'sale' && product.isOnSale) ||
        (selectedSpecial === 'new' && product.isNewArrival) ||
        (selectedSpecial === 'organic' && product.isOrganic))
  );

  const handleApplyPrice = () => {
    setAppliedMinPrice(draftMinPrice ? Number(draftMinPrice) : 0);
    setAppliedMaxPrice(draftMaxPrice ? Number(draftMaxPrice) : 150000);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setDraftMinPrice('');
    setDraftMaxPrice('');
    setAppliedMinPrice(0);
    setAppliedMaxPrice(150000);
    setSelectedSpecial('');
  };

  const isDefaultFilterState =
    selectedCategory === 'all' &&
    draftMinPrice === '' &&
    draftMaxPrice === '' &&
    appliedMinPrice === 0 &&
    appliedMaxPrice === 150000 &&
    selectedSpecial === '';

  return (
    <SiteShell>
      <div className="bg-gray-50">
        {/* Header Section */}
        <div className="border-b border-gray-200 bg-white">
          <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900">Sản Phẩm Trái Cây</h1>
            <p className="mt-1 text-sm text-gray-600">Hàng ngày nhập về các loại trái cây tươi mới chất lượng cao từ các nơi.</p>
          </div>
        </div>

        {/* Main Content with Sidebar */}
        <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
            {/* Sidebar */}
            <div className="space-y-6">
              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-green-700">
                  <span className="text-lg">☰</span>
                  <span>Danh Mục</span>
                </h3>
                <div className="space-y-3">
                  {categoryOptions.map((option) => {
                    const count = option.value === 'all'
                      ? PRODUCTS_MOCK.length
                      : PRODUCTS_MOCK.filter((product) => product.category === option.value).length;
                    const checked = selectedCategory === option.value;

                    return (
                      <label key={option.value} className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1 hover:bg-gray-50">
                        <span className="flex items-center gap-2 text-gray-700">
                          <input
                            type="radio"
                            name="category"
                            checked={checked}
                            onChange={() => setSelectedCategory(option.value)}
                            className="h-4 w-4 accent-green-600"
                          />
                          <span className={checked ? 'font-semibold text-green-700' : ''}>{option.label}</span>
                        </span>
                        <span className="text-sm text-gray-400">{count}</span>
                      </label>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-green-700">
                  <span className="text-lg">$</span>
                  <span>Khoảng Giá</span>
                </h3>
                <div className="space-y-3">
                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                    <select
                      value={draftMinPrice}
                      onChange={(e) => setDraftMinPrice(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700"
                    >
                      <option value="">Từ</option>
                      {pricePoints.map((option) => (
                        <option key={`min-${option.value}`} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <span className="text-lg font-semibold text-gray-400">-</span>
                    <select
                      value={draftMaxPrice}
                      onChange={(e) => setDraftMaxPrice(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700"
                    >
                      <option value="">Đến</option>
                      {pricePoints.map((option) => (
                        <option key={`max-${option.value}`} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={handleApplyPrice}
                    className="w-full rounded-lg bg-green-100 py-2 font-semibold text-green-700 transition hover:bg-green-200"
                  >
                    Áp Dụng
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-green-700">
                  <span className="text-lg">☆</span>
                  <span>Đặc Biệt</span>
                </h3>
                <div className="space-y-3">
                  {specialOptions.map((option) => (
                    <label key={option.value} className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 hover:bg-gray-50">
                      <input
                        type="radio"
                        name="special"
                        checked={selectedSpecial === option.value}
                        onChange={() => setSelectedSpecial(option.value)}
                        className="h-4 w-4 accent-green-600"
                      />
                      <span className={selectedSpecial === option.value ? 'font-semibold text-green-700' : 'text-gray-700'}>{option.label}</span>
                    </label>
                  ))}
                </div>
              </section>

              <button
                onClick={handleResetFilters}
                disabled={isDefaultFilterState}
                className="w-full rounded-xl border border-green-200 bg-white px-4 py-3 font-semibold text-green-700 transition hover:border-green-300 hover:bg-green-50 disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400 disabled:hover:bg-white"
              >
                Làm mới bộ lọc
              </button>
            </div>

            {/* Products Grid */}
            <div>
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Hiển thị <span className="font-semibold">{filteredProducts.length}</span> sản phẩm
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => {
                  const originalPrice = product.isOnSale ? Math.ceil((product.price * 1.18) / 1000) * 1000 : undefined;
                  const saleLabel = product.isOnSale ? '-15% SALE' : undefined;
                  return (
                  <ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    image={product.image}
                    unit={product.unit}
                    categoryLabel={CATEGORY_DISPLAY[product.category ?? 'all']}
                    originalPrice={originalPrice}
                    saleLabel={saleLabel}
                    isBestSeller={product.isBestSeller}
                    compact
                  />
                  );
                })}
              </div>

              {filteredProducts.length === 0 && (
                <div className="col-span-full py-12 text-center">
                  <p className="text-gray-500 text-lg">Không có sản phẩm phù hợp với điều kiện lọc của bạn</p>
                </div>
              )}

              {/* Pagination */}
              {filteredProducts.length > 0 && (
                <div className="mt-12 flex justify-center">
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((page) => (
                      <button
                        key={page}
                        className={`rounded px-4 py-2 font-medium transition-all ${
                          page === 1
                            ? 'bg-green-500 text-white'
                            : 'border border-gray-300 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}