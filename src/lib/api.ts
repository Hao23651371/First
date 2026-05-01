import type { Product } from '@/types';
import { normalizeImageUrl } from '@/utils/normalizeImageUrl';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? '/api';

const PRODUCTS_REVALIDATE_SECONDS = 60;
const PRODUCTS_TIMEOUT_MS = 8000;

type FetchProductsResult = {
	products: Product[];
	error: string | null;
};

export async function fetchProductsServer(): Promise<FetchProductsResult> {
	const apiUrl = process.env.NEXT_PUBLIC_MOCK_API_URL ?? API_BASE_URL;

	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), PRODUCTS_TIMEOUT_MS);

	try {
		const res = await fetch(`${apiUrl}/products`, {
			cache: 'force-cache',
			next: { revalidate: PRODUCTS_REVALIDATE_SECONDS },
			headers: { 'Content-Type': 'application/json' },
			signal: controller.signal,
		});

		if (!res.ok) {
			return {
				products: [],
				error: `Failed to fetch products: ${res.statusText}`,
			};
		}

		const payload = await res.json();
		// API returns { data: [...] } from our route
		const rawData: unknown = Array.isArray(payload) ? payload : payload?.data ?? [];
		const rawProducts = Array.isArray(rawData) ? rawData : [];

		const products: Product[] = rawProducts.map((item) => {
			const value = item as Partial<Product> & { image?: string };
			return {
				id: String(value.id ?? ''),
				name: String(value.name ?? 'Sản phẩm'),
				price: Number(value.price ?? 0),
				unit: String(value.unit ?? 'kg'),
				image: normalizeImageUrl(value.image),
				rating: typeof value.rating === 'number' ? value.rating : undefined,
			};
		});

		return { products, error: null };
	} catch (error) {
		if (error instanceof Error && error.name === 'AbortError') {
			return { products: [], error: 'Request to product source timed out' };
		}

		return { products: [], error: 'Internal server error' };
	} finally {
		clearTimeout(timeoutId);
	}
}