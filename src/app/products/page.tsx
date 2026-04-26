'use client';

import { SiteShell } from '@/components/user/SiteShell';
import { ProductCard } from '@/components/user/ProductCard';
import { layAnhSanPham } from '@/data/san-pham/anh-san-pham';
import { SAN_PHAM_MOCK, getMoTaNganSanPham } from '@/data/san-pham/du-lieu-san-pham';
import { taoDuLieuCartTrangSanPham } from '@/data/gio-hang/san-pham/du-lieu-cart-trang-san-pham';
import { useAppStore } from '@/store/store';
import { useEffect, useState } from 'react';

const categoryOptions = [
  { value: 'all', label: 'Tất cả' },
  { value: 'sale', label: 'Sale' },
  { value: 'new', label: 'Mới nhất' },
  { value: 'hot', label: 'HOT' },
  { value: 'normal', label: 'Bình thường' },
] as const;

type TrangThaiTheSanPham = Exclude<(typeof categoryOptions)[number]['value'], 'all'>;

const CATEGORY_DISPLAY: Record<string, string> = {
  all: 'TẤT CẢ SẢN PHẨM',
  tropical: 'TRÁI CÂY NHIỆT ĐỚI',
  citrus: 'TRÁI CÂY CÓ MÚI',
  berries: 'QUẢ MỌNG (BERRIES)',
  melon: 'DƯA & BÍ',
  imported: 'TRÁI CÂY NHẬP KHẨU',
};

function layNhomTrangThaiSanPham(product: (typeof SAN_PHAM_MOCK)[number]): TrangThaiTheSanPham {
  if (product.isOnSale) return 'sale';
  if (product.isBestSeller) return 'hot';
  if (product.isNewArrival) return 'new';

  return 'normal';
}

function khopDanhMucTrangThai(
  selectedCategory: (typeof categoryOptions)[number]['value'],
  product: (typeof SAN_PHAM_MOCK)[number]
): boolean {
  if (selectedCategory === 'all') return true;

  return layNhomTrangThaiSanPham(product) === selectedCategory;
}

function phanTichGiaTriNhap(rawValue: string): { type: 'empty' | 'number' | 'invalid'; value?: number } {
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

function getLoaiIchSanPham(name: string): string {
  const normalized = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (normalized.includes('tao')) return 'Giàu vitamin C, chất xơ';
  if (normalized.includes('cam')) return 'Giàu vitamin C, tăng đề kháng';
  if (normalized.includes('buoi')) return 'Múi mọng, vị thanh mát';
  if (normalized.includes('chuoi')) return 'Giàu kali, tốt cho tim mạch';
  if (normalized.includes('viet quat') || normalized.includes('dau tay')) return 'Giàu chất chống oxy hóa';
  if (normalized.includes('sau rieng')) return 'Đậm vị, thơm béo đặc trưng';
  if (normalized.includes('mang cut')) return 'Ngọt dịu, hậu vị thanh';
  if (normalized.includes('chom chom') || normalized.includes('vai')) return 'Vị ngọt mát, dễ ăn';
  if (normalized.includes('dua hau') || normalized.includes('dua luoi')) return 'Mọng nước, giải nhiệt tốt';
  if (normalized.includes('du du')) return 'Mềm thơm, dễ tiêu hóa';
  if (normalized.includes('luu')) return 'Giàu polyphenol tự nhiên';
  if (normalized.includes('bo sap')) return 'Béo mịn, giàu chất béo tốt';
  if (normalized.includes('mit')) return 'Thơm nức, múi dày ngọt';
  if (normalized.includes('na') || normalized.includes('man cau')) return 'Thịt quả mềm, ngọt thơm';
  if (normalized.includes('dao')) return 'Hương thơm nhẹ, vị ngọt';
  if (normalized.includes('chanh day')) return 'Chua thơm, giàu vitamin';
  if (normalized.includes('nho')) return 'Hỗ trợ sức khỏe tim mạch';
  if (normalized.includes('xoai')) return 'Bổ sung vitamin A, C';

  const moTaNgan = [
    'Tươi giòn, vị tự nhiên',
    'Ngọt dịu, dễ thưởng thức',
    'Mọng nước, thơm nhẹ',
    'Hậu vị thanh mát',
    'Chọn lọc chuẩn mỗi ngày',
  ] as const;
  const hash = normalized.split('').reduce((tong, kyTu) => tong + kyTu.charCodeAt(0), 0);

  return moTaNgan[hash % moTaNgan.length];
}

export default function ProductsPage() {
  const addSanPhamItem = useAppStore((state) => state.addSanPhamItem);
  const [selectedCategory, setSelectedCategory] = useState<(typeof categoryOptions)[number]['value']>('all');
  const [draftMinPrice, setDraftMinPrice] = useState<string>('');
  const [draftMaxPrice, setDraftMaxPrice] = useState<string>('');
  const [appliedMinPrice, setAppliedMinPrice] = useState<number>(0);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number>(150000);
  const [priceNotice, setPriceNotice] = useState<string>('');

  const effectiveMinPrice = Math.min(appliedMinPrice, appliedMaxPrice);
  const effectiveMaxPrice = Math.max(appliedMinPrice, appliedMaxPrice);

  const filteredProducts = SAN_PHAM_MOCK.filter(
    (product) =>
      khopDanhMucTrangThai(selectedCategory, product) &&
      product.price >= effectiveMinPrice &&
      product.price <= effectiveMaxPrice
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

    const nextMinPrice = minValue.type === 'number' ? minValue.value ?? 0 : 0;
    const nextMaxPrice = maxValue.type === 'number' ? maxValue.value ?? 150000 : 150000;
    const effectiveNextMin = Math.min(nextMinPrice, nextMaxPrice);
    const effectiveNextMax = Math.max(nextMinPrice, nextMaxPrice);

    setAppliedMinPrice(nextMinPrice);
    setAppliedMaxPrice(nextMaxPrice);

    const soSanPhamSauLoc = SAN_PHAM_MOCK.filter(
      (product) =>
        khopDanhMucTrangThai(selectedCategory, product) &&
        product.price >= effectiveNextMin &&
        product.price <= effectiveNextMax
    ).length;

    if (minValue.type === 'number' && maxValue.type === 'number' && soSanPhamSauLoc === 0) {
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
    setAppliedMaxPrice(150000);
    setPriceNotice('');
  };

  const isDefaultFilterState =
    selectedCategory === 'all' &&
    draftMinPrice === '' &&
    draftMaxPrice === '' &&
    appliedMinPrice === 0 &&
    appliedMaxPrice === 150000;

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
                      ? SAN_PHAM_MOCK.length
                      : SAN_PHAM_MOCK.filter((product) => khopDanhMucTrangThai(option.value, product)).length;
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
                    <input
                      type="text"
                      value={draftMinPrice}
                      onChange={(e) => setDraftMinPrice(e.target.value)}
                      placeholder="Từ (vd: 30000)"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400"
                    />
                    <span className="text-lg font-semibold text-gray-400">-</span>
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
                  Hiển thị <span className="font-semibold">{filteredProducts.length}</span> sản phẩm
                </p>
              </div>

              {priceNotice && (
                <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 shadow-sm">
                  {priceNotice}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => {
                  const coSale = Boolean(product.isOnSale);
                  const originalPrice = coSale ? Math.ceil((product.price * 1.18) / 1000) * 1000 : undefined;
                  const badgeText = coSale
                    ? 'Sale'
                    : product.isBestSeller
                      ? 'HOT'
                      : product.isNewArrival
                        ? 'Mới nhất'
                        : undefined;

                  return (
                  <ProductCard
                    key={product.id}
                    name={product.name}
                    price={product.price}
                    image={layAnhSanPham(product.imageKey)}
                    unit={product.unit}
                    description={getMoTaNganSanPham(product.name)}
                    benefitText={getLoaiIchSanPham(product.name)}
                    categoryLabel={CATEGORY_DISPLAY[product.category ?? 'all']}
                    originalPrice={originalPrice}
                    badgeText={badgeText}
                    highlightAsPromotion={coSale}
                    compact
                    showCartIcon
                    onAddToCart={() => addSanPhamItem(taoDuLieuCartTrangSanPham(product))}
                  />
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