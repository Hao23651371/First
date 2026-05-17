'use client';

/* eslint-disable @typescript-eslint/no-explicit-any */

import { Suspense } from 'react';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';
import { ProductCard } from '@/components/user/ProductCard';
import { layAnhSanPham } from '@/data/san-pham/anh-san-pham';
import { taoDuLieuCartTrangSanPham } from '@/data/gio-hang/san-pham/du-lieu-cart-trang-san-pham';
import { useAppStore } from '@/store/store';
import { useEffect, useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import type { Product } from '@/types';
import { useSearchParams } from 'next/navigation';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import {
  getMoTaNganSanPham,
  getLoaiIchSanPham,
} from '@/data/san-pham/du-lieu-san-pham';

const categoryOptions = [
  { value: 'all', label: 'Tất cả' },
  { value: 'sale', label: 'Sale' },
  { value: 'new', label: 'Mới nhất' },
  { value: 'hot', label: 'HOT' },
  { value: 'normal', label: 'Bình thường' },
] as const;

type TrangThaiTheSanPham = Exclude<
  (typeof categoryOptions)[number]['value'],
  'all'
>;

const CATEGORY_DISPLAY: Record<string, string> = {
  all: 'TẤT CẢ SẢN PHẨM',
  tropical: 'TRÁI CÂY NHIỆT ĐỚI',
  citrus: 'TRÁI CÂY CÓ MÚI',
  berries: 'QUẢ MỌNG (BERRIES)',
  melon: 'DƯA & BÍ',
  imported: 'TRÁI CÂY NHẬP KHẨU',
};

function layNhomTrangThaiSanPham(product: any): TrangThaiTheSanPham {
  if (product.isOnSale) return 'sale';
  if (product.isBestSeller) return 'hot';
  if (product.isNewArrival) return 'new';

  return 'normal';
}

function khopDanhMucTrangThai(
  selectedCategory: (typeof categoryOptions)[number]['value'],
  product: any
): boolean {
  if (selectedCategory === 'all') return true;
  if (selectedCategory === 'sale') return Boolean(product.isOnSale);
  if (selectedCategory === 'hot')
    return !Boolean(product.isOnSale) && Boolean(product.isBestSeller);
  if (selectedCategory === 'new')
    return !Boolean(product.isOnSale) && Boolean(product.isNewArrival);
  if (selectedCategory === 'normal')
    return (
      !Boolean(product.isOnSale) &&
      !Boolean(product.isBestSeller) &&
      !Boolean(product.isNewArrival)
    );

  return false;
}

function phanTichGiaTriNhap(rawValue: string): {
  type: 'empty' | 'number' | 'invalid';
  value?: number;
} {
  const raw = rawValue.trim();

  if (raw === '') {
    return { type: 'empty' };
  }

  const normalized = raw.replace(/[.,\s]/g, '');
  if (/^\d+$/.test(normalized)) {
    return { type: 'number', value: Number(normalized) };
  }

  return { type: 'invalid' };
}

function chuanHoaChuoiTimKiem(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tinhKhoangCachLevenshtein(
  firstValue: string,
  secondValue: string
): number {
  if (firstValue === secondValue) return 0;
  if (firstValue.length === 0) return secondValue.length;
  if (secondValue.length === 0) return firstValue.length;

  const previousRow = Array.from(
    { length: secondValue.length + 1 },
    (_, index) => index
  );

  for (let firstIndex = 1; firstIndex <= firstValue.length; firstIndex += 1) {
    const currentRow = [firstIndex];

    for (
      let secondIndex = 1;
      secondIndex <= secondValue.length;
      secondIndex += 1
    ) {
      const substitutionCost =
        firstValue[firstIndex - 1] === secondValue[secondIndex - 1] ? 0 : 1;
      currentRow[secondIndex] = Math.min(
        previousRow[secondIndex] + 1,
        currentRow[secondIndex - 1] + 1,
        previousRow[secondIndex - 1] + substitutionCost
      );
    }

    for (let index = 0; index < previousRow.length; index += 1) {
      previousRow[index] = currentRow[index];
    }
  }

  return previousRow[secondValue.length];
}

function khopGanDungSanPham(product: any, query: string): boolean {
  const normalizedQuery = chuanHoaChuoiTimKiem(query);

  if (!normalizedQuery) {
    return true;
  }

  const normalizedName = chuanHoaChuoiTimKiem(product.name ?? '');
  const normalizedOrigin = chuanHoaChuoiTimKiem(product.origin ?? '');
  const searchableText = [normalizedName, normalizedOrigin]
    .filter(Boolean)
    .join(' ');

  if (searchableText.includes(normalizedQuery)) {
    return true;
  }

  const queryTokens = normalizedQuery.split(' ');
  const nameTokens = normalizedName.split(' ');
  const originTokens = normalizedOrigin.split(' ');

  if (queryTokens.every((token) => searchableText.includes(token))) {
    return true;
  }

  if (
    nameTokens.some(
      (token) =>
        token.includes(normalizedQuery) || normalizedQuery.includes(token)
    ) ||
    originTokens.some(
      (token) =>
        token.includes(normalizedQuery) || normalizedQuery.includes(token)
    )
  ) {
    return true;
  }

  if (normalizedQuery.length < 3) {
    return false;
  }

  const nameDistance = tinhKhoangCachLevenshtein(
    normalizedQuery,
    normalizedName
  );
  const allowedDistance = Math.max(1, Math.floor(normalizedQuery.length * 0.3));

  if (nameDistance <= allowedDistance) {
    return true;
  }

  return [...nameTokens, ...originTokens].some((token) => {
    if (token.length < 3) {
      return false;
    }

    const tokenDistance = tinhKhoangCachLevenshtein(normalizedQuery, token);
    const tokenAllowedDistance = Math.max(
      1,
      Math.floor(Math.min(normalizedQuery.length, token.length) * 0.34)
    );

    return tokenDistance <= tokenAllowedDistance;
  });
}

function ProductsPageContent() {
  const addSanPhamItem = useAppStore((state) => state.addSanPhamItem);
  const storedSearchTerm = useAppStore((state) => state.productSearchTerm);
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categoryOptions)[number]['value']>('all');
  const [draftMinPrice, setDraftMinPrice] = useState<string>('');
  const [draftMaxPrice, setDraftMaxPrice] = useState<string>('');
  const [appliedMinPrice, setAppliedMinPrice] = useState<number>(0);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number>(
    Number.POSITIVE_INFINITY
  );
  const [priceNotice, setPriceNotice] = useState<string>('');
  const urlSearchQuery = searchParams.get('search') ?? '';
  const searchQuery = urlSearchQuery.trim() || storedSearchTerm.trim();

  const effectiveMinPrice = Math.min(appliedMinPrice, appliedMaxPrice);
  const effectiveMaxPrice = Math.max(appliedMinPrice, appliedMaxPrice);

  const {
    products: productsFromApi,
    loading,
    error: productsError,
  } = useProducts();

  // Normalize API products to the shape expected in existing UI helpers
  const PRODUCTS_NORMALIZED = productsFromApi.map((p: Product) => ({
    id: String(p.id),
    name: p.name,
    price: Number(p.price ?? 0),
    unit: p.unit ?? 'kg',
    origin: p.origin ?? undefined,
    image: p.image ?? undefined,
    description: p.description ?? undefined,
    status: p.status ?? p.category ?? undefined,
    isOnSale: Boolean(p.isOnSale),
    isBestSeller: Boolean(p.isBestSeller),
    isNewArrival: Boolean(p.isNewArrival),
    category: p.category ?? p.status ?? undefined,
    discountPercent: Number(p.discountPercent ?? 0),
    stock: Number(p.stock ?? 0),
  }));

  const filteredProducts = PRODUCTS_NORMALIZED.filter(
    (product) =>
      khopDanhMucTrangThai(selectedCategory, product) &&
      product.price >= effectiveMinPrice &&
      product.price <= effectiveMaxPrice &&
      khopGanDungSanPham(product, searchQuery)
  );

  useEffect(() => {
    if (!priceNotice) return;

    const timeoutId = window.setTimeout(() => {
      setPriceNotice('');
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [priceNotice]);

  const handleApplyPrice = () => {
    const minValue = phanTichGiaTriNhap(draftMinPrice);
    const maxValue = phanTichGiaTriNhap(draftMaxPrice);

    const laSaiDangMotChuMotSo =
      (minValue.type === 'invalid' && maxValue.type === 'number') ||
      (minValue.type === 'number' && maxValue.type === 'invalid');

    if (laSaiDangMotChuMotSo) {
      setPriceNotice('Không tìm thấy vì bạn chọn sai, vui lòng chọn lại giá.');
      return;
    }

    if (minValue.type === 'invalid' || maxValue.type === 'invalid') {
      setPriceNotice('Không tìm thấy vì bạn chọn sai, vui lòng chọn lại giá.');
      return;
    }

    const nextMinPrice = minValue.type === 'number' ? (minValue.value ?? 0) : 0;
    const nextMaxPrice =
      maxValue.type === 'number'
        ? (maxValue.value ?? Number.POSITIVE_INFINITY)
        : Number.POSITIVE_INFINITY;
    const effectiveNextMin = Math.min(nextMinPrice, nextMaxPrice);
    const effectiveNextMax = Math.max(nextMinPrice, nextMaxPrice);

    setAppliedMinPrice(nextMinPrice);
    setAppliedMaxPrice(nextMaxPrice);

    const soSanPhamSauLoc = PRODUCTS_NORMALIZED.filter(
      (product) =>
        khopDanhMucTrangThai(selectedCategory, product) &&
        product.price >= effectiveNextMin &&
        product.price <= effectiveNextMax
    ).length;

    if (
      minValue.type === 'number' &&
      maxValue.type === 'number' &&
      soSanPhamSauLoc === 0
    ) {
      setPriceNotice('Không có sản phẩm.');
      return;
    }

    setPriceNotice('');
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setDraftMinPrice('');
    setDraftMaxPrice('');
    setAppliedMinPrice(0);
    setAppliedMaxPrice(Number.POSITIVE_INFINITY);
    setPriceNotice('');
  };

  const isDefaultFilterState =
    selectedCategory === 'all' &&
    draftMinPrice === '' &&
    draftMaxPrice === '' &&
    appliedMinPrice === 0 &&
    appliedMaxPrice === Number.POSITIVE_INFINITY;

  return (
    <SiteShell>
      <div className="bg-gray-50">
        {/* Header Section */}
        <div className="border-b border-gray-200 bg-white">
          <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Sản Phẩm Trái Cây
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Hàng ngày nhập về các loại trái cây tươi mới chất lượng cao từ các
              nơi.
            </p>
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
                    const count =
                      option.value === 'all'
                        ? PRODUCTS_NORMALIZED.length
                        : PRODUCTS_NORMALIZED.filter((product) =>
                            khopDanhMucTrangThai(option.value, product)
                          ).length;
                    const checked = selectedCategory === option.value;

                    return (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1 hover:bg-gray-50"
                      >
                        <span className="flex items-center gap-2 text-gray-700">
                          <input
                            type="radio"
                            name="category"
                            checked={checked}
                            onChange={() => setSelectedCategory(option.value)}
                            className="h-4 w-4 accent-green-600"
                          />
                          <span
                            className={
                              checked ? 'font-semibold text-green-700' : ''
                            }
                          >
                            {option.label}
                          </span>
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
                    <input
                      type="text"
                      value={draftMinPrice}
                      onChange={(e) => setDraftMinPrice(e.target.value)}
                      placeholder="Từ (vd: 30000)"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400"
                    />
                    <span className="text-lg font-semibold text-gray-400">
                      -
                    </span>
                    <input
                      type="text"
                      value={draftMaxPrice}
                      onChange={(e) => setDraftMaxPrice(e.target.value)}
                      placeholder="Đến (vd: 100000)"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400"
                    />
                  </div>
                  <button
                    onClick={handleApplyPrice}
                    className="w-full rounded-lg bg-green-100 py-2 font-semibold text-green-700 transition hover:bg-green-200"
                  >
                    Áp Dụng
                  </button>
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
                  Hiển thị{' '}
                  <span className="font-semibold">
                    {filteredProducts.length}
                  </span>{' '}
                  sản phẩm
                </p>
                {searchQuery && (
                  <p className="mt-1 text-sm text-gray-500">
                    Kết quả cho “
                    <span className="font-semibold">{searchQuery}</span>”.
                  </p>
                )}
              </div>

              {priceNotice && (
                <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 shadow-sm">
                  {priceNotice}
                </div>
              )}

              {productsError && (
                <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800 shadow-sm">
                  Lỗi khi tải sản phẩm: {productsError}. Kiểm tra kết nối SQL
                  Server và biến môi trường `SQLSERVER_*`.
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => {
                  const salePercent =
                    product.discountPercent > 0
                      ? product.discountPercent
                      : undefined;
                  const originalPrice = salePercent
                    ? Math.ceil(
                        (product.price * 100) / (100 - salePercent) / 1000
                      ) * 1000
                    : undefined;
                  const badgeText = salePercent
                    ? `Sale ${salePercent}%`
                    : product.isBestSeller
                      ? 'HOT'
                      : product.isNewArrival
                        ? 'Mới'
                        : undefined;
                  const saleText = salePercent ? `-${salePercent}%` : undefined;

                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      className="group block"
                    >
                      <ProductCard
                        name={product.name}
                        price={product.price}
                        image={normalizeImageUrl(product.image)}
                        unit={product.unit}
                        description={
                          product.description ??
                          getMoTaNganSanPham(product.name)
                        }
                        benefitText={getLoaiIchSanPham(product.name)}
                        categoryLabel={
                          CATEGORY_DISPLAY[product.category ?? 'all']
                        }
                        originalPrice={originalPrice}
                        badgeText={badgeText}
                        saleText={saleText}
                        highlightAsPromotion={Boolean(salePercent)}
                        compact={false}
                        showCartIcon={true}
                        onAddToCart={(e) => {
                          e.stopPropagation();
                          addSanPhamItem(taoDuLieuCartTrangSanPham(product, 1));
                        }}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <SiteShell>
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          </div>
        </SiteShell>
      }
    >
      <ProductsPageContent />
    </Suspense>
  );
}
