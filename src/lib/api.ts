import type { Product } from '@/types';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import { getProducts } from '@/data/mockDb';

// Intentionally retained for future revalidation tuning.
const PRODUCTS_REVALIDATE_SECONDS = 60;

type FetchProductsResult = {
  products: Product[];
  error: string | null;
};

export async function fetchProductsServer(): Promise<FetchProductsResult> {
  try {
    const rows = getProducts()
      .filter((product) => product.isActive)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 100)
      .map((product) => ({
        id: product.productId,
        name: product.productName,
        description: product.description,
        price: product.price,
        origin: product.origin,
        weight: product.weight,
        imageUrl: product.imageUrl,
        status: product.status,
        stock: product.stock,
        discountPercent: product.discountPercent,
      }));

    const products: Product[] = rows.map((r) => {
      const status = String(r.status ?? '')
        .trim()
        .toLowerCase();
      const productId = String(r.id ?? '').trim();
      const rawName = String(r.name ?? 'Sản phẩm');
      const rawDescription = String(r.description ?? '');

      return {
        id: productId,
        name: rawName,
        price: Number(r.price ?? 0),
        unit: String(r.weight ?? 'kg'),
        image: normalizeImageUrl(r.imageUrl),
        description: rawDescription,
        status: String(r.status ?? undefined),
        discountPercent:
          typeof r.discountPercent === 'number'
            ? r.discountPercent
            : Number(r.discountPercent ?? 0),
        stock: typeof r.stock === 'number' ? r.stock : Number(r.stock ?? 0),
        category: status,
        isOnSale: status === 'sale',
        isBestSeller: status === 'hot',
        isNewArrival: status === 'new',
      } as Product;
    });

    return { products, error: null };
  } catch (err) {
    console.error('fetchProductsServer error:', err);
    return { products: [], error: 'Internal server error' };
  }
}
