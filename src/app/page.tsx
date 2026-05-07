import Image from 'next/image';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';
import { ANH_TRANG_CHU } from '@/data/trang-chu/anh-trang-chu';
import { ProductCard } from '@/components/user/ProductCard';
import ProductCardClient from '@/components/user/ProductCardClient';
import { fetchProductsServer } from '@/lib/api';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import { getMoTaNganSanPham, getLoaiIchSanPham } from '@/data/san-pham/du-lieu-san-pham';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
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

        <section id="home-products" className="mx-auto mt-6 max-w-[1600px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 text-center">
            <h2 className="text-3xl font-black text-[#1f4f2d]">Sản phẩm nổi bật</h2>
          </div>

          <HomeProducts />
        </section>
      </div>
    </SiteShell>
  );
}

const SO_SAN_PHAM_TRANG_CHU = 15;

function layNgauNhienPhanTu<T>(danhSach: readonly T[], soLuong: number): T[] {
  const ketQua = [...danhSach];
  for (let i = ketQua.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [ketQua[i], ketQua[j]] = [ketQua[j], ketQua[i]];
  }
  return ketQua.slice(0, Math.min(soLuong, ketQua.length));
}

async function HomeProducts() {
  const { products, error } = await fetchProductsServer();
  // Debug: show error or product count when empty
  if (error) {
    return <div className="text-center py-12 text-red-600">Lỗi khi tải sản phẩm: {error}</div>;
  }

  const chosen = layNgauNhienPhanTu(products, SO_SAN_PHAM_TRANG_CHU);

  if (!chosen.length) {
    return (
      <div className="text-center py-12 text-neutral-500">
        Không có sản phẩm (số sản phẩm trả về: {products.length})
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
      {chosen.map((p) => {
        const salePercent = (p.discountPercent ?? 0) > 0 ? p.discountPercent : undefined;
        const originalPrice = salePercent
          ? Math.ceil((p.price * 100) / (100 - salePercent) / 1000) * 1000
          : undefined;
        const badgeText = salePercent
          ? `Sale ${salePercent}%`
          : p.isBestSeller
            ? 'HOT'
            : p.isNewArrival
              ? 'Mới'
              : undefined;
        const saleText = salePercent ? `-${salePercent}%` : undefined;

        return (
          <Link key={p.id} href={`/products/${p.id}`} className="group block">
            <ProductCardClient
              id={p.id}
              name={p.name}
              price={p.price}
              image={normalizeImageUrl(p.image)}
              unit={p.unit ?? 'kg'}
              description={p.description ?? getMoTaNganSanPham(p.name)}
              benefitText={getLoaiIchSanPham(p.name)}
              originalPrice={originalPrice}
              badgeText={badgeText}
              saleText={saleText}
              highlightAsPromotion={Boolean(salePercent)}
              compact={false}
            />
          </Link>
        );
      })}
    </div>
  );
}
