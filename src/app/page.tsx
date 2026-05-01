import Image from 'next/image';
import { cookies } from 'next/headers';
import { SiteShell } from '@/components/user/SiteShell';
import { ANH_TRANG_CHU, ANH_TRANG_CHU_MAC_DINH } from '@/data/trang-chu/anh-trang-chu';
import { layAnhSanPham } from '@/data/san-pham/anh-san-pham';
import { getMoTaNganSanPham } from '@/data/san-pham/du-lieu-san-pham';
import { fetchProductsServer } from '@/lib/api';
import { layAnhKhuyenMai } from '@/data/khuyen-mai/anh-khuyen-mai';
import { KHUYEN_MAI_SAN_PHAM } from '@/data/khuyen-mai/du-lieu-khuyen-mai';
import LoginForm from './(auth)/login/LoginForm';

export const dynamic = 'force-dynamic';

const SO_SAN_PHAM_TRANG_CHU = 10;
const SO_KHUYEN_MAI_TRANG_CHU = 7;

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

function taoNhanQuaCauChoKhuyenMai(subtitle: string): string {
  const subtitleTags = subtitle
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 2);

  if (subtitleTags.length > 0) {
    return subtitleTags.join(' • ');
  }

  return 'Trai cay tuoi • Uu dai hom nay';
}

type HomeDisplayProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  summary: string;
  benefit: string;
  badge?: 'HOT' | 'Mới nhất' | 'Sale';
  originalPrice?: number;
};

function layNgauNhienPhanTu<T>(danhSach: readonly T[], soLuong: number): T[] {
  const ketQua = [...danhSach];

  for (let i = ketQua.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [ketQua[i], ketQua[j]] = [ketQua[j], ketQua[i]];
  }

  return ketQua.slice(0, Math.min(soLuong, ketQua.length));
}

async function HomeProducts() {
  const { products } = await fetchProductsServer();
  const sanPhamNgauNhien = layNgauNhienPhanTu(products, SO_SAN_PHAM_TRANG_CHU);
  const khuyenMaiNgauNhien = layNgauNhienPhanTu(KHUYEN_MAI_SAN_PHAM, SO_KHUYEN_MAI_TRANG_CHU);

  const tuSanPham: HomeDisplayProduct[] = sanPhamNgauNhien.map((item) => {
    const coSale = Boolean(item.isOnSale);
    const originalPrice = coSale ? Math.ceil((item.price * 1.18) / 1000) * 1000 : undefined;

    return {
      id: `sp-${item.id}`,
      name: item.name,
      price: item.price,
      image: layAnhSanPham(item.imageKey),
      summary: getMoTaNganSanPham(item.name),
      benefit: getLoaiIchSanPham(item.name),
      badge: item.isBestSeller ? 'HOT' : item.isNewArrival ? 'Mới nhất' : item.isOnSale ? 'Sale' : undefined,
      originalPrice,
    };
  });

  const tuKhuyenMai: HomeDisplayProduct[] = khuyenMaiNgauNhien.map((item) => {
    return {
      id: `km-${item.id}`,
      name: item.name,
      price: item.price,
      image: layAnhKhuyenMai(item.imageKey),
      summary: item.subtitle,
      benefit: taoNhanQuaCauChoKhuyenMai(item.subtitle),
      badge: item.badge,
      originalPrice: item.originalPrice,
    };
  });

  const displayProducts: HomeDisplayProduct[] = layNgauNhienPhanTu([...tuSanPham, ...tuKhuyenMai], tuSanPham.length + tuKhuyenMai.length);

  if (displayProducts.length === 0) {
    return (
      <div className="text-center">
        <p className="text-neutral-500">Không có sản phẩm nào</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        {displayProducts.map((item) => (
          <article
            key={item.id}
            className="w-full overflow-hidden rounded-[20px] border border-[#dfe5de] bg-white shadow-[0_8px_18px_rgba(15,23,42,0.06)] transition hover:-translate-y-1 hover:shadow-[0_14px_24px_rgba(15,23,42,0.1)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image src={item.image} alt={item.name} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" className="object-cover" />
              {item.badge && (
                <div className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#146c3c] px-3 py-1 text-xs font-semibold text-white shadow-sm">
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="M10 2.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Zm3.2 5.6-3.6 3.8a.8.8 0 0 1-1.14.03L6.8 10.3a.8.8 0 1 1 1.13-1.13l1.08 1.08 3.02-3.19a.8.8 0 0 1 1.16 1.02Z" />
                  </svg>
                  {item.badge}
                </div>
              )}
              <button
                type="button"
                aria-label={`Yêu thích ${item.name}`}
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-[#2f8d52] shadow-sm transition hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m12 20-1.1-1C6 14.5 3 11.8 3 8.5A4.5 4.5 0 0 1 7.5 4C9.2 4 10.8 4.8 12 6c1.2-1.2 2.8-2 4.5-2A4.5 4.5 0 0 1 21 8.5c0 3.3-3 6-7.9 10.5L12 20Z" />
                </svg>
              </button>
            </div>

            <div className="space-y-2 p-3">
              <div>
                <h2 className="text-[1.7rem] font-bold leading-tight text-[#177245]">{item.name}</h2>
                <p className="mt-1 text-sm text-[#5f6f64]">{item.summary}</p>
              </div>

              <div className="flex items-center gap-2 rounded-lg bg-[#f2f6f1] px-2.5 py-1.5 text-xs text-[#5f6f64]">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#2f8d52]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 12h16" />
                  <path d="M12 4v16" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
                {item.benefit}
              </div>

              <div className="flex items-end justify-between">
                <div className="flex flex-col gap-1">
                  {typeof item.originalPrice === 'number' && item.originalPrice > item.price && (
                    <p className="text-xs text-[#b6b6b6] line-through">{item.originalPrice.toLocaleString('vi-VN')}đ/kg</p>
                  )}
                  <p className="text-3xl font-black text-[#1f8e4d]">
                    {item.price.toLocaleString('vi-VN')}
                    <span className="ml-1.5 text-base font-semibold text-[#6c7d70]">đ/kg</span>
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Mua ${item.name}`}
                  className="grid h-9 w-9 place-items-center rounded-full bg-[#24924f] text-white shadow-[0_6px_14px_rgba(36,146,79,0.25)] transition hover:bg-[#1f8045]"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="9" cy="20" r="1.5" />
                    <circle cx="18" cy="20" r="1.5" />
                    <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 8H7" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

export default async function HomePage() {
  const cookieStore = await cookies();
  const authToken = cookieStore.get('auth_token')?.value;

  if (!authToken) {
    return <LoginForm />;
  }

  return (
    <SiteShell>
      <div className="pb-16">
        <section className="mx-4 mt-6 overflow-hidden rounded-[28px] border border-[#dfe8dc] bg-[linear-gradient(130deg,#f5f8ef_0%,#edf4e5_48%,#f4f9ed_100%)] shadow-[0_12px_28px_rgba(31,66,41,0.08)] sm:mx-6 lg:mx-8">
          <div className="grid min-h-[300px] items-center gap-6 px-6 py-7 lg:grid-cols-[1.1fr_1fr] lg:px-10">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#9acb7f] px-4 py-2 text-sm font-semibold text-white shadow-sm">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 3c2.5 4.2 5.6 6.6 9 7.2-1 3.2-3.1 5.4-6.4 6.6" />
                  <path d="M5.1 20c-.8-4.6.2-8.3 2.8-11.2" />
                </svg>
                TRÁI CÂY TƯƠI - CHẤT LƯỢNG MỖI NGÀY
              </span>

              <div>
                <h1 className="text-[3.2rem] font-black uppercase leading-[0.95] text-[#0d5b35] sm:text-[4rem] lg:text-[4.4rem]">
                  TRÁI CÂY TƯƠI NGON
                </h1>
                <p className="mt-3 text-[1.75rem] text-[#2c3d32]">Tươi ngon mỗi ngày - Sức khỏe cho cả nhà</p>
              </div>

              <a href="#home-products" className="inline-flex items-center gap-4 rounded-full bg-[#ff9c21] px-8 py-3 text-3xl font-black uppercase text-white shadow-[0_12px_26px_rgba(255,156,33,0.35)] transition hover:bg-[#f58f13]">
                MUA NGAY
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/25">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="m8 5 8 7-8 7" />
                  </svg>
                </span>
              </a>
            </div>

            <div className="relative min-h-[220px] overflow-hidden rounded-[24px] border border-[#8caf7f] bg-gradient-to-br from-[#a7c998]/70 via-[#7faa72]/28 to-[#5f8c54]/32 shadow-[0_30px_65px_rgba(13,63,36,0.34),inset_0_2px_10px_rgba(255,255,255,0.35)] ring-2 ring-[#7faa72]">
              <div className="pointer-events-none absolute inset-0 z-[2] rounded-[24px] ring-1 ring-[#d3e3cc]/65" />
              <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-tr from-black/20 via-transparent to-white/25" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-24 bg-gradient-to-l from-black/18 to-transparent" />
              <div className="pointer-events-none absolute -bottom-12 -left-10 z-[1] h-44 w-44 rounded-full bg-[#6ca457]/30 blur-2xl" />
              <div className="pointer-events-none absolute -top-12 right-8 z-[1] h-40 w-40 rounded-full bg-white/30 blur-2xl" />
              <Image
                src={ANH_TRANG_CHU.hero}
                alt="Trái cây tươi"
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center scale-[1.03] contrast-125 saturate-125 brightness-[1.04]"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto mt-6 max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-[#dfe5de] bg-white/80 p-10 text-center shadow-[0_12px_28px_rgba(15,23,42,0.06)]">
            <h2 className="text-3xl font-bold text-[#1f4f2d]">Khám phá bộ sưu tập đầy đủ tại trang Sản phẩm</h2>
            <p className="mt-3 text-base text-[#546a5a]">Trang Chủ hiện chỉ hiển thị thông tin chính. Bạn có thể xem tất cả sản phẩm tại trang Sản phẩm để xem danh sách đầy đủ.</p>
            <a href="/products" className="mt-6 inline-flex rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700">Xem Sản phẩm</a>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
