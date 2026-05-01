import { useEffect, useState } from 'react';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import type { Product } from '@/types';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) {
          throw new Error(`Failed to load products: ${res.status}`);
        }

        const payload = await res.json();
        const data = Array.isArray(payload) ? payload : payload?.data ?? [];
        
        const normalized: Product[] = data.map((item: any) => {
          const statusString = String(item.status ?? item.category ?? '').trim().toLowerCase();
          const isOnSale = Boolean(item.isOnSale ?? statusString === 'sale');
          const isBestSeller = Boolean(item.isBestSeller ?? statusString === 'hot');
          const isNewArrival = Boolean(item.isNewArrival ?? statusString === 'new');
          const categoryValue = item.category ?? item.status ?? '';

          return {
            id: String(item.id ?? ''),
            name: String(item.name ?? 'Sản phẩm'),
            price: Number(item.price ?? 0),
            unit: String(item.unit ?? 'kg'),
            image: normalizeImageUrl(item.imageUrl ?? item.image ?? item.imageKey),
            description: String(item.description ?? ''),
            discountPercent: Number(item.discountPercent ?? 0),
            stock: Number(item.stock ?? 0),
            status: String(item.status ?? ''),
            isBestSeller,
            isOnSale,
            isNewArrival,
            isOrganic: Boolean(item.isOrganic),
            category: categoryValue,
          };
        });

        setProducts(normalized);
        setError(null);
      } catch (err) {
        setError((err as Error).message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { products, loading, error } as const;
}
