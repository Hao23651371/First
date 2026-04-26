"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { SiteShell } from '@/components/user/SiteShell';
import { useAppStore } from '@/store/store';
import { ANH_KHUYEN_MAI, layAnhKhuyenMai } from '@/data/khuyen-mai/anh-khuyen-mai';
import { KHUYEN_MAI_SAN_PHAM, KHUYEN_MAI_VOUCHERS, type KhuyenMaiSanPham } from '@/data/khuyen-mai/du-lieu-khuyen-mai';
import { taoDuLieuCartTrangKhuyenMai } from '@/data/gio-hang/khuyen-mai/du-lieu-cart-trang-khuyen-mai';

function taoNhanQuaCauChoKhuyenMai(product: KhuyenMaiSanPham): string[] {
  const subtitleTags = product.subtitle
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 2);

  if (subtitleTags.length > 0) {
    return subtitleTags;
  }

  return ['Trai cay tuoi', 'Uu dai hom nay'];
}

function HeroFruitArt() {
  const heroOranges = ANH_KHUYEN_MAI.heroOrange;
  const heroMix = ANH_KHUYEN_MAI.heroMain;
  const heroThumbs = [
    { key: 'kiwi', src: ANH_KHUYEN_MAI.heroKiwi },
    { key: 'watermelon', src: ANH_KHUYEN_MAI.heroWatermelon },
    { key: 'pineapple', src: ANH_KHUYEN_MAI.heroPineapple },
    { key: 'grapes', src: ANH_KHUYEN_MAI.heroGrapes },
  ] as const;

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#f7be31_0%,#ff951d_100%)] shadow-[0_28px_60px_rgba(239,138,28,0.24)]">
      <Image
        src={heroMix}
        alt="Trái cây mùa hè"
        fill
        unoptimized
        className="object-cover opacity-60"
        sizes="(max-width: 1024px) 100vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#f9b130]/50 via-transparent to-[#fb8e22]/35" />
      <div className="absolute left-8 top-1/2 h-48 w-48 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white/60 shadow-[0_18px_30px_rgba(0,0,0,0.16)] sm:left-12 sm:h-56 sm:w-56">
        <Image src={heroOranges} alt="Quả quýt lớn" fill unoptimized className="object-cover" sizes="240px" />
      </div>
      <div className="absolute right-8 top-8 grid grid-cols-2 gap-3 sm:right-10">
        {heroThumbs.map((item) => (
          <div key={item.key} className="relative h-24 w-24 overflow-hidden rounded-[22px] border-4 border-white/35 shadow-[0_18px_30px_rgba(0,0,0,0.15)]">
            <Image
              src={item.src}
              alt={item.key}
              fill
              unoptimized
              className="object-cover"
              sizes="96px"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.12))]" />
    </div>
  );
}

function VoucherBand() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showCopyToast, setShowCopyToast] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setShowCopyToast(true);

    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = window.setTimeout(() => {
      setShowCopyToast(false);
    }, 3000);
  };

  const handleUseNow = () => {
    const element = document.querySelector('.products-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="voucher-section" className="mx-4 mt-6 sm:mx-6 lg:mx-8">
      <div className="overflow-hidden rounded-[30px] border border-[#f0d7a8] bg-[linear-gradient(90deg,#fff5df_0%,#ffe8be_22%,#fff1d2_50%,#ffe8be_78%,#fff5df_100%)] px-4 py-4 shadow-[0_18px_40px_rgba(183,119,32,0.12)] sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-3 text-[#a56a1a]">
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/85 shadow-sm transition duration-300 hover:bg-white hover:scale-110 hover:shadow-md cursor-pointer">‹</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className="transition duration-300 hover:text-[#8d4b08] hover:font-bold cursor-pointer">Xem thêm mã</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/85 shadow-sm transition duration-300 hover:bg-white hover:scale-110 hover:shadow-md cursor-pointer">›</span>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-4">
          {KHUYEN_MAI_VOUCHERS.map((voucher) => (
            <article key={voucher.code} className={`rounded-[24px] border border-white/70 bg-gradient-to-br ${voucher.palette} px-4 py-4 shadow-[0_12px_26px_rgba(190,120,25,0.12)] transition duration-300 hover:shadow-[0_18px_40px_rgba(190,120,25,0.2)] hover:-translate-y-1`}>
              <p className="text-lg font-black text-[#8d4b08]">{voucher.title}</p>
              <p className="mt-1 text-sm text-[#946d3a]">{voucher.subtitle}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-full bg-white/85 px-3 py-1 text-[11px] font-black tracking-[0.25em] text-[#9d6118]">{voucher.code}</span>
                <button
                  onClick={() => {
                    if (copiedCode === voucher.code) {
                      handleUseNow();
                    } else {
                      handleCopyCode(voucher.code);
                    }
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                    copiedCode === voucher.code
                      ? 'bg-[#2ecc71] text-white hover:bg-[#27ae60]'
                      : 'bg-white text-[#c17514] hover:bg-orange-50'
                  }`}
                >
                  {copiedCode === voucher.code ? 'Dùng ngay' : 'Sao chép mã'}
                </button>
              </div>
            </article>
          ))}
        </div>

        {showCopyToast && (
          <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center gap-4 rounded-[32px] bg-gradient-to-r from-[#2ecc71] via-[#27ae60] to-[#1e8449] px-8 py-5 shadow-[0_20px_50px_rgba(46,204,113,0.4)] animate-in slide-in-from-bottom-8 duration-300 border border-white/20">
            <span className="text-lg font-bold text-white">✓ Đã sao chép thành công</span>
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product, imageUrl }: { product: KhuyenMaiSanPham; imageUrl: string }) {
  const addKhuyenMaiItem = useAppStore((state) => state.addKhuyenMaiItem);
  const nhanQuaCau = taoNhanQuaCauChoKhuyenMai(product);
  const moTaQuaCau = nhanQuaCau.join(' • ');

  return (
    <article className="group relative overflow-hidden rounded-[24px] border border-[#f1e1cc] bg-white shadow-[0_12px_28px_rgba(98,55,0,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(98,55,0,0.12)]">
      <div className="absolute left-3 top-3 z-10 rounded-full bg-[#f5b348] px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white shadow-sm">
        {product.badge}
      </div>
      <div className="relative aspect-square overflow-hidden bg-[#fffaf0]">
        <Image src={imageUrl} alt={product.name} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="space-y-2 px-4 pb-4 pt-3">
        <div>
          <h3 className="line-clamp-1 text-[17px] font-bold text-[#1f1f1f]">{product.name}</h3>
          <p className="line-clamp-2 text-[13px] leading-snug text-[#757575]">{product.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-[#f2f6f1] px-2.5 py-1.5 text-xs text-[#5f6f64]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-[#2f8d52]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 12h16" />
            <path d="M12 4v16" />
            <circle cx="12" cy="12" r="9" />
          </svg>
          <p className="truncate font-medium">{moTaQuaCau}</p>
        </div>
        <div className="flex items-end gap-2">
          <p className="text-[23px] font-black leading-none text-[#1f9f54]">{product.price.toLocaleString('vi-VN')}</p>
          <span className="pb-0.5 text-xs font-semibold text-[#888]">đ/kg</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-[#b6b6b6] line-through">{product.originalPrice.toLocaleString('vi-VN')}đ/kg</p>
          </div>

          <button
            onClick={() => addKhuyenMaiItem(taoDuLieuCartTrangKhuyenMai(product))}
            className="grid h-11 w-11 place-items-center rounded-full bg-[#23a853] text-white shadow-[0_10px_16px_rgba(35,168,83,0.22)] transition hover:bg-[#179548]"
            aria-label={`Thêm ${product.name} vào giỏ`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6h15l-2 8H8L6 6Z" />
              <path d="M6 6 5 3H2" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function PromotionsPage() {
  const cartCount = useAppStore((state) => state.cartCount);

  const mappedProducts = useMemo(
    () =>
      KHUYEN_MAI_SAN_PHAM.map((product) => ({
        product,
        imageUrl: layAnhKhuyenMai(product.imageKey),
      })),
    []
  );

  return (
    <SiteShell>
      <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(255,228,173,0.52),transparent_28%),linear-gradient(180deg,#fffdf6_0%,#fff8e8_44%,#fffefc_100%)] pb-16 pt-4">
        <div className="pointer-events-none absolute left-[-80px] top-[150px] h-60 w-60 rounded-full bg-[#ffd79a]/35 blur-3xl" />
        <div className="pointer-events-none absolute right-[-90px] top-[520px] h-80 w-80 rounded-full bg-[#ffb16f]/20 blur-3xl" />

        <section className="mx-4 overflow-hidden rounded-[34px] border border-white/65 bg-[linear-gradient(90deg,#ffd86d_0%,#ffb03a_48%,#f68f22_100%)] shadow-[0_26px_60px_rgba(196,116,27,0.18)] sm:mx-6 lg:mx-8">
          <div className="grid min-h-[440px] gap-8 px-6 py-8 lg:grid-cols-[1fr_1.1fr_1fr] lg:px-10">
            <div className="flex items-end justify-center lg:justify-start">
              <HeroFruitArt />
            </div>

            <div className="flex items-center justify-center text-center text-white">
              <div className="max-w-[560px] space-y-5">
                <span className="inline-flex items-center rounded-full border border-white/45 bg-white/15 px-5 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-white/95 backdrop-blur">
                  Khuyến mãi mùa hè
                </span>
                <h1 className="text-5xl font-black uppercase leading-[1.05] drop-shadow-[0_3px_10px_rgba(0,0,0,0.14)] sm:text-6xl lg:text-[64px]">
                  Giảm đến 40%
                  <span className="mt-2 block">Lễ hội trái cây mùa hè</span>
                </h1>
                <p className="mx-auto max-w-[42rem] text-base text-white/90 sm:text-lg">
                  Ưu đãi tươi mới cho những lựa chọn trái cây chất lượng, rực rỡ và phong phú mỗi ngày.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    href="#voucher-section"
                    className="rounded-full border border-white/55 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
                  >
                    Khám phá ngay
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex items-end justify-center lg:justify-end">
              <div className="grid gap-3">
                <div className="relative h-28 w-28 rounded-[26px] border-4 border-white/40 bg-[linear-gradient(135deg,#b7e65a_0%,#73b82d_100%)] shadow-[0_18px_30px_rgba(0,0,0,0.12)]">
                  <div className="absolute left-4 top-5 h-14 w-14 rounded-full bg-[#6a9f2d]" />
                  <div className="absolute right-4 top-5 h-12 w-12 rounded-full bg-[#dff5a8]" />
                </div>
                <div className="relative h-32 rounded-[28px] border-4 border-white/35 bg-[linear-gradient(135deg,#ff9d58_0%,#ffd46d_100%)] shadow-[0_18px_30px_rgba(0,0,0,0.12)]">
                  <div className="absolute left-4 top-6 h-16 w-16 rounded-full bg-[#fff5c4]" />
                  <div className="absolute right-4 top-6 h-16 w-16 rounded-full bg-[#f55d4c]" />
                  <div className="absolute left-10 bottom-4 h-10 w-20 rounded-full bg-[#8bd54a]" />
                </div>
                <div className="relative h-28 w-44 rounded-[28px] border-4 border-white/35 bg-[linear-gradient(135deg,#f6b7bb_0%,#ffd98a_100%)] shadow-[0_18px_30px_rgba(0,0,0,0.12)]">
                  <div className="absolute left-6 top-6 h-16 w-16 rounded-full bg-[#ff6e7f]" />
                  <div className="absolute right-8 top-5 h-18 w-18 rounded-full bg-[#f3c148]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <VoucherBand />

        <section className="products-section mx-auto mt-10 max-w-[1560px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#cc7f1f]">🔥 Sản phẩm khuyến mãi cực hot 🔥</p>
            <h2 className="mt-2 text-3xl font-black text-[#212121] sm:text-4xl">Ưu đãi nổi bật hôm nay</h2>
            <p className="mt-3 text-sm text-[#6f6f6f]">Giỏ hàng đang có <span className="font-bold text-[#1f9f54]">{cartCount}</span> trái cây khuyến mãi.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {mappedProducts.map(({ product, imageUrl }) => (
              <ProductCard key={product.id} product={product} imageUrl={imageUrl} />
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}