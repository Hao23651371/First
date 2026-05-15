'use client';

import { useState, type MouseEvent } from 'react';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=1200&q=80';

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
  unit?: string;
  description?: string;
  benefitText?: string;
  categoryLabel?: string;
  originalPrice?: number;
  saleLabel?: string;
  saleText?: string;
  badgeText?: string;
  isBestSeller?: boolean;
  highlightAsPromotion?: boolean;
  compact?: boolean;
  showCartIcon?: boolean;
  onAddToCart?: (e: MouseEvent<HTMLButtonElement>) => void;
};

export function ProductCard({
  name,
  price,
  image,
  unit = 'kg',
  description,
  benefitText,
  categoryLabel,
  originalPrice,
  saleLabel,
  saleText,
  badgeText,
  isBestSeller,
  highlightAsPromotion = false,
  compact = false,
  showCartIcon = false,
  onAddToCart,
}: ProductCardProps) {
  const [imageSrc, setImageSrc] = useState<string>(image || FALLBACK_IMAGE);

  const resolvedBadgeText =
    badgeText ??
    saleText ??
    (saleLabel ? 'Sale' : isBestSeller ? 'HOT' : undefined);

  const handleImageError = () => {
    setImageSrc(FALLBACK_IMAGE);
  };

  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${compact ? 'max-w-none' : ''}`}
    >
      {resolvedBadgeText && (
        <div
          className={`absolute left-3 top-3 z-10 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white ${highlightAsPromotion ? 'bg-[#f5b348]' : 'bg-red-500'}`}
        >
          {resolvedBadgeText}
        </div>
      )}

      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        <img
          src={imageSrc}
          alt={name}
          loading="lazy"
          onError={handleImageError}
          className={`h-full w-full transition-transform duration-500 object-cover object-center group-hover:scale-105 ${compact ? 'p-0' : 'p-3'}`}
        />
      </div>

      <div
        className={`flex flex-1 flex-col justify-between ${compact ? 'p-2.5' : 'p-3'}`}
      >
        <div className="space-y-2">
          <h3
            className={`line-clamp-2 font-semibold leading-tight text-gray-800 ${compact ? 'min-h-[34px] text-lg' : 'min-h-[40px] text-xl'}`}
          >
            {name}
          </h3>

          {description && (
            <p
              className={`line-clamp-2 text-gray-500 ${compact ? 'text-xs' : 'text-sm'}`}
            >
              {description}
            </p>
          )}

          {benefitText && (
            <div className="flex items-center gap-2 rounded-lg bg-[#f2f6f1] px-2.5 py-1.5 text-xs text-[#5f6f64]">
              <svg
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 shrink-0 text-[#2f8d52]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M4 12h16" />
                <path d="M12 4v16" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              <p className="line-clamp-1 font-medium">{benefitText}</p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="flex flex-col gap-1">
            {typeof originalPrice === 'number' && originalPrice > price && (
              <p className="text-xs text-gray-400 line-through">
                {originalPrice.toLocaleString('vi-VN')}/{unit}
              </p>
            )}
            <div className="flex items-end gap-2">
              <p
                className={`${compact ? 'text-2xl' : 'text-3xl'} font-bold text-green-600`}
              >
                {price.toLocaleString('vi-VN')}
              </p>
              <span className="pb-1 text-xs text-gray-500">/{unit}</span>
            </div>
          </div>

          {showCartIcon && (
            <button
              type="button"
              onClick={onAddToCart}
              aria-label={`Mua ${name}`}
              className={`grid place-items-center rounded-full bg-green-600 text-white transition hover:bg-green-700 ${compact ? 'h-9 w-9' : 'h-10 w-10'}`}
            >
              <svg
                viewBox="0 0 24 24"
                className={`${compact ? 'h-4 w-4' : 'h-5 w-5'}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="9" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
                <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 8H7" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
