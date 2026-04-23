import Image from 'next/image';

const FALLBACK_IMAGE = '/images/TaoMy.png';

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
  unit?: string;
  categoryLabel?: string;
  originalPrice?: number;
  saleLabel?: string;
  isBestSeller?: boolean;
  compact?: boolean;
};

export function ProductCard({
  name,
  price,
  image,
  unit = 'kg',
  categoryLabel,
  originalPrice,
  saleLabel,
  isBestSeller,
  compact = false,
}: ProductCardProps) {
  return (
    <div className={`group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${compact ? 'max-w-none' : ''}`}>
      {(saleLabel || isBestSeller) && (
        <div className="absolute left-3 top-3 z-10 rounded-full bg-red-500 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
          {saleLabel ?? 'HOT SALE'}
        </div>
      )}

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-50">
        <Image
          src={image || FALLBACK_IMAGE}
          alt={name}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
          className={`transition-transform duration-500 group-hover:scale-105 ${compact ? 'object-cover p-0' : 'object-contain p-3'}`}
        />
      </div>

      <div className={`space-y-1 ${compact ? 'p-2.5' : 'p-3'}`}>
        {categoryLabel && (
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-gray-400">{categoryLabel}</p>
        )}

        <h3 className={`line-clamp-2 font-semibold leading-tight text-gray-800 ${compact ? 'min-h-[34px] text-lg' : 'min-h-[40px] text-xl'}`}>{name}</h3>

        <div className="flex items-end gap-2">
          <p className={`${compact ? 'text-2xl' : 'text-3xl'} font-bold text-green-600`}>{price.toLocaleString('vi-VN')}</p>
          <span className="pb-1 text-xs text-gray-500">/{unit}</span>
        </div>

        {typeof originalPrice === 'number' && originalPrice > price && (
          <p className="mt-1 text-xs text-gray-400 line-through">
            {originalPrice.toLocaleString('vi-VN')}/{unit}
          </p>
        )}

        <button className={`mt-2 w-full rounded-md bg-green-600 text-sm font-semibold text-white transition hover:bg-green-700 ${compact ? 'py-1.5' : 'py-2'}`}>
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}