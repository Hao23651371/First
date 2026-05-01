import type { Product } from '@/types';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import db from '@/lib/db';

const PRODUCTS_REVALIDATE_SECONDS = 60;

type FetchProductsResult = {
  products: Product[];
  error: string | null;
};

export async function fetchProductsServer(): Promise<FetchProductsResult> {
  try {
    const rows = await db.query<any[]>(`
      SELECT TOP 100
        CAST(productId AS VARCHAR(50)) AS id,
        productName AS name,
        description,
        price,
        origin,
        weight,
        imageUrl,
        status,
        stock,
        discountPercent
      FROM products
      WHERE isActive = 1
      ORDER BY createdAt DESC
    `);

    const products: Product[] = rows.map((r) => {
      const status = String(r.status ?? '').trim().toLowerCase();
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
        discountPercent: typeof r.discountPercent === 'number' ? r.discountPercent : Number(r.discountPercent ?? 0),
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
