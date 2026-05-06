import { useQuery } from '@tanstack/react-query';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import type { Product } from '@/types';

export function useProducts() {
  const query = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('/api/products');

      if (!res.ok) {
        throw new Error(`Failed to load products: ${res.status}`);
      }

      const payload = await res.json();
      const data = Array.isArray(payload) ? payload : (payload?.data ?? []);

      const get = (o: Record<string, unknown>, k: string) => o[k];

      return data.map((item: Record<string, unknown>) => {
        const statusString = String(
          get(item, 'status') ?? get(item, 'category') ?? ''
        )
          .trim()
          .toLowerCase();
        const isOnSale = Boolean(
          get(item, 'isOnSale') ?? statusString === 'sale'
        );
        const isBestSeller = Boolean(
          get(item, 'isBestSeller') ?? statusString === 'hot'
        );
        const isNewArrival = Boolean(
          get(item, 'isNewArrival') ?? statusString === 'new'
        );
        const categoryValue =
          get(item, 'category') ?? get(item, 'status') ?? '';

        return {
          id: String(get(item, 'id') ?? ''),
          name: String(get(item, 'name') ?? 'Sản phẩm'),
          price: Number(get(item, 'price') ?? 0),
          unit: String(get(item, 'unit') ?? 'kg'),
          image: normalizeImageUrl(
            (get(item, 'imageUrl') ??
              get(item, 'image') ??
              get(item, 'imageKey')) as unknown
          ),
          description: String(get(item, 'description') ?? ''),
          discountPercent: Number(get(item, 'discountPercent') ?? 0),
          stock: Number(get(item, 'stock') ?? 0),
          status: String(get(item, 'status') ?? ''),
          isBestSeller,
          isOnSale,
          isNewArrival,
          isOrganic: Boolean(get(item, 'isOrganic')),
          category: categoryValue as string,
        } as Product;
      }) as Product[];
    },
  });

  return {
    products: query.data ?? [],
    loading: query.isLoading,
    error: query.error instanceof Error ? query.error.message : null,
    refetch: query.refetch,
  } as const;
}
