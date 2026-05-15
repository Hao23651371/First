'use client';

import Image from 'next/image';
import Link from 'next/link';
import { SiteShell } from '@/components/user/SiteShell';
import { useAppStore } from '@/store/store';
import { ANH_KHUYEN_MAI } from '@/data/khuyen-mai/anh-khuyen-mai';
import { useProducts } from '@/hooks/useProducts';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import { ProductCard } from '@/components/user/ProductCard';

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
        <Image
          src={heroOranges}
          alt="Quả quýt lớn"
          fill
          unoptimized
          className="object-cover"
          sizes="240px"
        />
      </div>
      <div className="absolute right-8 top-8 grid grid-cols-2 gap-3 sm:right-10">
        {heroThumbs.map((item) => (
          <div
            key={item.key}
            className="relative h-24 w-24 overflow-hidden rounded-[22px] border-4 border-white/35 shadow-[0_18px_30px_rgba(0,0,0,0.15)]"
          >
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

export default function PromotionsPage() {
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
                  Ưu đãi tươi mới cho những lựa chọn trái cây chất lượng, rực rỡ
                  và phong phú mỗi ngày.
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

        <section className="products-section mx-auto mt-10 max-w-[1560px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#cc7f1f]">
              🔥 Khuyến mãi hôm nay
            </p>
            <h2 className="mt-2 text-3xl font-black text-[#212121] sm:text-4xl">
              Sản phẩm đang Sale
            </h2>
            <p className="mt-3 text-sm text-[#6f6f6f]">
              Danh sách các sản phẩm đang khuyến mãi — hiển thị tất cả mục Sale.
            </p>
          </div>

          {/* Sale products grid */}
          <SaleProductsList />
        </section>
      </div>
    </SiteShell>
  );
}

function SaleProductsList() {
  const { products, loading, error } = useProducts();
  const saleProducts = products.filter(
    (p) => Boolean(p.isOnSale) || Number(p.discountPercent) > 0
  );
  const addSanPhamItem = useAppStore((state) => state.addSanPhamItem);

  if (loading) {
    return (
      <div className="py-12 text-center">Đang tải sản phẩm khuyến mãi...</div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-red-600">
        Lỗi khi tải sản phẩm: {error}
      </div>
    );
  }

  if (!saleProducts.length) {
    return (
      <div className="py-12 text-center text-neutral-600">
        Hiện không có sản phẩm khuyến mãi.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {saleProducts.map((product) => {
        const salePercent =
          Number(product.discountPercent) > 0
            ? Number(product.discountPercent)
            : undefined;
        const originalPrice = salePercent
          ? Math.ceil((product.price * 100) / (100 - salePercent) / 1000) * 1000
          : undefined;

        return (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group block"
          >
            <ProductCard
              name={product.name}
              price={product.price}
              image={normalizeImageUrl(product.image || '')}
              unit={product.unit}
              description={product.description}
              benefitText={product.description}
              originalPrice={originalPrice}
              badgeText={salePercent ? `Sale ${salePercent}%` : undefined}
              saleText={salePercent ? `-${salePercent}%` : undefined}
              highlightAsPromotion={Boolean(salePercent)}
              showCartIcon
              onAddToCart={() =>
                addSanPhamItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image || '',
                  quantity: 1,
                  unit: product.unit,
                })
              }
            />
          </Link>
        );
      })}
    </div>
  );
}
