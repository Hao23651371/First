/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { SiteShell } from '@/components/user/SiteShell';
import { useToast } from '@/components/ui/Toast';
import { ProductReviews } from '@/components/user/ProductReviews';

const FALLBACK_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=1200&q=80';
import { getMoTaNganSanPham } from '@/data/san-pham/du-lieu-san-pham';
import { taoDuLieuCartTrangSanPham } from '@/data/gio-hang/san-pham/du-lieu-cart-trang-san-pham';
import { useAppStore } from '@/store/store';

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getProductSlug(product: { id?: string; name: string }) {
  return product.id || slugify(product.name);
}

function normalizeText(name: string) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function getBenefitText(name: string) {
  const normalized = normalizeText(name);

  if (normalized.includes('tao'))
    return 'Giàu vitamin C, giúp đẹp da và tăng sức đề kháng.';
  if (normalized.includes('cam'))
    return 'Giàu vitamin C, hỗ trợ hệ miễn dịch và thanh nhiệt.';
  if (normalized.includes('buoi'))
    return 'Giàu chất xơ, phù hợp ăn nhẹ và tốt cho tiêu hóa.';
  if (normalized.includes('chuoi'))
    return 'Bổ sung kali, hỗ trợ tim mạch và giảm mệt mỏi.';
  if (normalized.includes('viet quat') || normalized.includes('dau tay'))
    return 'Giàu chất chống oxy hóa, tốt cho làn da và sức khỏe.';
  if (normalized.includes('sau rieng'))
    return 'Chứa năng lượng cao, béo ngậy và thỏa mãn vị giác.';
  if (normalized.includes('mang cut'))
    return 'Mát lành, bổ sung vitamin A và C, tốt cho hệ miễn dịch.';
  if (normalized.includes('vai'))
    return 'Ngọt mát, giàu chất xơ và vitamin cho ngày năng động.';
  if (normalized.includes('dua hau') || normalized.includes('dua luoi'))
    return 'Nguồn nước tự nhiên, giải nhiệt và làm mát cơ thể.';
  if (normalized.includes('du du'))
    return 'Mềm thơm, dễ tiêu hóa và hỗ trợ tiêu hóa khỏe mạnh.';
  if (normalized.includes('luu'))
    return 'Giàu polyphenol, tốt cho tim mạch và da dẻ.';
  if (normalized.includes('bo sap'))
    return 'Béo mịn, bổ sung chất béo tốt và vitamin thiết yếu.';
  if (normalized.includes('mit'))
    return 'Thơm ngọt, là lựa chọn tuyệt vời cho món salad và tráng miệng.';
  if (normalized.includes('na'))
    return 'Ngọt thơm, giàu vitamin và chất khoáng cho năng lượng.';
  if (normalized.includes('dao'))
    return 'Vị thơm nhẹ, thanh mát, phù hợp ăn tươi hoặc chế biến.';
  if (normalized.includes('chanh day'))
    return 'Chua ngọt, giàu vitamin C và chất xơ cho tiêu hóa tốt.';
  if (normalized.includes('nho'))
    return 'Tốt cho tim mạch, giàu chất chống oxy hóa và khoáng chất.';
  if (normalized.includes('xoai'))
    return 'Bổ sung vitamin A/C, giúp da sáng và tăng sức đề kháng.';

  return 'Trái cây chọn lọc tươi ngon, giàu dinh dưỡng cho ngày mới.';
}

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params?.slug || '';
  const addSanPhamItem = useAppStore((state) => state.addSanPhamItem);
  const toggleWishlist = useAppStore((state) => state.toggleWishlist);
  const isInWishlist = useAppStore((state) => state.isInWishlist);
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState<any | null>(null);
  const [similarProducts, setSimilarProducts] = useState<any[]>([]);
  const cartItems = useAppStore((state) => state.cartItems);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) return;
        const payload = await res.json();
        const data = payload?.data ?? [];

        // find by id or slugified name
        const found =
          data.find((item: any) => String(item.id) === slug) ||
          data.find((item: any) => slugify(item.name) === slug);
        if (!found) {
          if (mounted) setProduct(null);
          return;
        }
        if (mounted) {
          setProduct(found);
          setSimilarProducts(
            data
              .filter(
                (d: any) =>
                  d.category === found.category &&
                  String(d.id) !== String(found.id)
              )
              .slice(0, 4)
          );
        }
      } catch (err) {
        console.error(err);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (!product) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-center shadow-sm">
            <h1 className="text-3xl font-bold text-neutral-900">
              Không tìm thấy sản phẩm
            </h1>
            <p className="mt-3 text-neutral-600">
              Sản phẩm bạn yêu cầu không tồn tại hoặc đã bị xóa.
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              [Debug: slug = &quot;{slug}&quot;]
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              Quay về danh sách sản phẩm
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  const imageSrc = product.image || product.imageUrl || '';
  const salePercent =
    product.discountPercent > 0 ? product.discountPercent : undefined;
  const originalPrice = salePercent
    ? Math.ceil((product.price * 100) / (100 - salePercent) / 1000) * 1000
    : undefined;
  const subtotal = product.price * quantity;
  const sectionProducts =
    similarProducts.length > 0 ? similarProducts : cartItems.slice(0, 4);
  const sectionTitle =
    similarProducts.length > 0
      ? 'Sản phẩm tương tự'
      : 'Sản phẩm trong giỏ hàng';
  const sectionEmptyText =
    similarProducts.length > 0
      ? 'Không có sản phẩm tương tự.'
      : 'Không có sản phẩm trong giỏ hàng.';

  const handleAddToCart = () => {
    addSanPhamItem(taoDuLieuCartTrangSanPham(product, quantity));
    showToast(`Đã thêm "${product.name}" vào giỏ hàng`, 'success');
  };

  const productJsonLd = product
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description ?? getBenefitText(product.name),
        image: product.image || product.imageUrl || FALLBACK_PRODUCT_IMAGE,
        sku: String(product.id || product.productId || slug),
        brand: { '@type': 'Brand', name: 'Fresh Fruit' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'VND',
          price: product.price,
          availability:
            (product.stock ?? 1) > 0
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          seller: { '@type': 'Organization', name: 'Fresh Fruit' },
        },
      }
    : null;

  const handleToggleWishlist = () => {
    const item = {
      id: String(product.id || product.productId || slug),
      name: product.name,
      price: product.price,
      image: product.image || product.imageUrl || FALLBACK_PRODUCT_IMAGE,
      unit: product.unit,
      origin: product.origin,
      slug,
    };
    toggleWishlist(item);
    const inList = isInWishlist(item.id);
    showToast(
      inList
        ? 'Đã xóa khỏi yêu thích'
        : `Đã thêm "${product.name}" vào yêu thích`,
      inList ? 'info' : 'success'
    );
  };

  const handleBuyNow = () => {
    const single = taoDuLieuCartTrangSanPham(product, quantity);
    try {
      sessionStorage.setItem('checkoutSingle', JSON.stringify(single));
    } catch (e) {
      // ignore
    }
    router.push('/checkout?single=1');
  };

  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `https://freshfruit.vn/products/${slug}`;
  const handleShare = async (platform: 'facebook' | 'copy') => {
    if (platform === 'copy') {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Đã copy link sản phẩm!', 'success');
      } catch {
        showToast('Không thể copy link', 'error');
      }
    } else if (platform === 'facebook') {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
        '_blank',
        'width=600,height=400'
      );
    }
  };

  return (
    <SiteShell>
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/products"
            className="text-sm font-semibold text-green-700 transition hover:text-green-900"
          >
            ← Trở về danh sách sản phẩm
          </Link>
        </div>

        <div className="grid gap-10">
          <section className="space-y-6 rounded-[32px] border border-neutral-200 bg-white p-6 shadow-sm">
            <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
              <div className="rounded-[32px] border border-neutral-200 bg-neutral-50 p-4">
                <div className="relative overflow-hidden rounded-[28px] bg-white shadow-sm">
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={product.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                      }}
                      className="h-[520px] w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-[520px] items-center justify-center bg-neutral-100 text-sm text-neutral-500">
                      Không có hình ảnh
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {product.isOnSale && (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
                        Sale {salePercent}%
                      </span>
                    )}
                    {!product.isOnSale && product.isBestSeller && (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
                        HOT
                      </span>
                    )}
                    {!product.isOnSale && product.isNewArrival && (
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
                        Mới nhất
                      </span>
                    )}
                  </div>

                  <h1 className="text-4xl font-black text-neutral-900">
                    {product.name}
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-neutral-600">
                    <span className="font-semibold text-neutral-700">
                      Mô tả:
                    </span>{' '}
                    {product.description ??
                      `${getMoTaNganSanPham(product.name)} ${getBenefitText(product.name)}`}
                  </p>
                </div>

                <div className="flex flex-wrap items-end gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl font-black text-green-700">
                        {product.price.toLocaleString('vi-VN')}đ
                      </span>
                      <span className="text-sm text-neutral-500">
                        /{product.unit}
                      </span>
                    </div>
                    {originalPrice && (
                      <p className="text-sm text-neutral-500 line-through">
                        Giá gốc: {originalPrice.toLocaleString('vi-VN')}đ/
                        {product.unit}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-3 rounded-[24px] border border-neutral-200 bg-neutral-50 p-5 text-sm text-neutral-700">
                  {[
                    { label: 'Xuất xứ', value: product.origin },
                    { label: 'Nhà cung cấp', value: product.supplier },
                  ].map((field) => (
                    <div
                      className="flex items-center justify-between gap-3"
                      key={field.label}
                    >
                      <span className="font-semibold">{field.label}</span>
                      <span>{field.value ?? '-'}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-neutral-700">
                      Số lượng
                    </span>
                    <div className="inline-flex items-center rounded-full border border-neutral-300 bg-white shadow-sm">
                      <button
                        type="button"
                        onClick={() =>
                          setQuantity((prev) => Math.max(1, prev - 1))
                        }
                        className="h-11 w-11 text-lg font-bold text-neutral-700 transition hover:bg-neutral-100"
                      >
                        -
                      </button>
                      <span className="w-16 text-center text-lg font-semibold text-neutral-900">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((prev) => prev + 1)}
                        className="h-11 w-11 text-lg font-bold text-neutral-700 transition hover:bg-neutral-100"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      onClick={handleAddToCart}
                      className="rounded-full bg-green-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      Thêm vào giỏ
                    </button>
                    <button
                      onClick={handleBuyNow}
                      className="rounded-full border border-green-700 bg-white px-6 py-4 text-sm font-semibold text-green-700 transition hover:bg-green-50"
                    >
                      Mua ngay
                    </button>
                  </div>
                  <button
                    onClick={handleToggleWishlist}
                    className={`flex w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition ${
                      isInWishlist(
                        String(product.id || product.productId || slug)
                      )
                        ? 'border-red-300 bg-red-50 text-red-600 hover:bg-red-100'
                        : 'border-neutral-300 bg-white text-neutral-700 hover:border-red-300 hover:bg-red-50 hover:text-red-600'
                    }`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill={
                        isInWishlist(
                          String(product.id || product.productId || slug)
                        )
                          ? 'currentColor'
                          : 'none'
                      }
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    {isInWishlist(
                      String(product.id || product.productId || slug)
                    )
                      ? 'Đã yêu thích'
                      : 'Thêm vào yêu thích'}
                  </button>

                  {/* Social Share */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs font-medium text-neutral-500">
                      Chia sẻ:
                    </span>
                    <button
                      onClick={() => handleShare('facebook')}
                      className="flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="currentColor"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                      Facebook
                    </button>
                    <button
                      onClick={() => handleShare('copy')}
                      className="flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-100"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      Copy link
                    </button>
                  </div>
                </div>

                <div className="rounded-3xl bg-emerald-50 p-4 text-sm text-emerald-900">
                  <p className="font-semibold">Tạm tính</p>
                  <p className="mt-1 text-2xl font-black text-emerald-900">
                    {subtotal.toLocaleString('vi-VN')}đ
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <div className="rounded-[32px] border border-neutral-200 bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-neutral-900">
                {sectionTitle}
              </h2>
              {sectionProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {sectionProducts.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${getProductSlug(item)}`}
                      className="group overflow-hidden rounded-[24px] border border-neutral-200 bg-neutral-50 shadow-sm transition hover:border-green-400 hover:shadow-md"
                    >
                      <div className="relative h-40 w-full overflow-hidden bg-white">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            onError={(event) => {
                              event.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                            }}
                            className="h-full w-full object-cover transition group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-neutral-100 text-xs text-neutral-500">
                            Không có ảnh
                          </div>
                        )}
                      </div>
                      <div className="space-y-2 p-4">
                        <p className="line-clamp-2 font-semibold text-neutral-900">
                          {item.name}
                        </p>
                        <div className="flex items-end justify-between">
                          <div className="flex flex-col gap-1">
                            <p className="text-lg font-bold text-green-600">
                              {item.price.toLocaleString('vi-VN')}đ
                            </p>
                            <p className="text-xs text-neutral-500">
                              /{item.unit ?? 'kg'}
                            </p>
                          </div>
                          {item.isOnSale && (
                            <span className="inline-block rounded-full bg-red-100 px-2 py-1 text-xs font-semibold text-red-700">
                              Sale
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-center text-neutral-600">
                  {sectionEmptyText}
                </p>
              )}
            </div>

            <div className="rounded-[32px] border border-neutral-200 bg-emerald-50 p-6 text-neutral-900 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-700">
                Gợi ý mua thêm
              </p>
              <p className="mt-3 text-sm leading-6">
                Chọn thêm trái cây tươi để có giỏ hàng đầy đủ dinh dưỡng cho cả
                gia đình.
              </p>
            </div>

            <ProductReviews
              productId={String(product.id || product.productId || slug)}
            />
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
