import type { Product } from '@/types';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';
import { connectDB } from '@/lib/mongodb';
import { ProductModel } from '@/lib/models/Product';

type FetchProductsResult = {
  products: Product[];
  error: string | null;
};

export async function fetchProductsServer(): Promise<FetchProductsResult> {
  try {
    await connectDB();
    const rows = await ProductModel.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    const products: Product[] = rows.map((r) => {
      const status = String(r.status ?? '')
        .trim()
        .toLowerCase();
      const productId = String(r.productId ?? '').trim();
      const rawName = String(r.productName ?? 'Sản phẩm');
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
