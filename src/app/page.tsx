'use client';

import { useEffect, useState } from 'react';
import { SiteShell } from '@/components/user/SiteShell';
import { ProductCard } from '@/components/user/ProductCard';
import type { Product } from '@/types';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        if (!res.ok) {
          throw new Error(`Failed to fetch products: ${res.statusText}`);
        }
        const json = await res.json();
        setProducts(json.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <SiteShell>
      <div className="pb-20">
        <section className="relative mx-8 mt-6 flex h-[400px] items-center overflow-hidden rounded-[40px] bg-[#1a4d3e]">
          <div className="z-10 ml-20 space-y-4">
            <div className="inline-block rounded-tr-[40px] rounded-bl-[40px] bg-orange-400 p-6">
              <h2 className="text-4xl font-black uppercase leading-none text-white">Tươi Ngon <br /> Mỗi Ngày</h2>
            </div>
          </div>
          <div className="absolute right-10 bottom-0 h-[90%] w-1/3 rounded-full bg-yellow-500 opacity-20 blur-3xl" />
        </section>

        <section className="mx-auto mt-16 max-w-7xl px-8">
          <h2 className="mb-10 text-center text-3xl font-bold text-gray-800">Best Sellers</h2>
          
          {loading && (
            <div className="text-center">
              <p className="text-gray-500">Đang tải dữ liệu...</p>
            </div>
          )}

          {error && (
            <div className="rounded-lg bg-red-100 p-4 text-red-700">
              <p>Lỗi: {error}</p>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="text-center">
              <p className="text-gray-500">Không có sản phẩm nào</p>
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
              {products.map((item) => (
                <ProductCard key={item.id} name={item.name} price={item.price} image={item.image} />
              ))}
            </div>
          )}
        </section>
      </div>
    </SiteShell>
  );
}