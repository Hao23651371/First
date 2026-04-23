import { Suspense } from 'react';
import { SiteShell } from '@/components/user/SiteShell';
import { ProductCard } from '@/components/user/ProductCard';
import { ProductCardSkeleton } from '@/components/user/ProductCardSkeleton';
import { fetchProductsServer } from '@/lib/api';

export const revalidate = 60;

const HOME_LOCAL_IMAGES = ['/images/TaoMy.png', '/images/OiLe.png', '/images/Chuoi.png', '/images/Bo.png'] as const;

async function BestSellerProducts() {
  const { products, error } = await fetchProductsServer();

  if (error) {
    return (
      <div className="rounded-lg bg-red-100 p-4 text-red-700">
        <p>Lỗi: {error}</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center">
        <p className="text-gray-500">Không có sản phẩm nào</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
      {products.map((item, index) => (
        <ProductCard
          key={item.id}
          name={item.name}
          price={item.price}
          image={HOME_LOCAL_IMAGES[index % HOME_LOCAL_IMAGES.length]}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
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

          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <ProductCardSkeleton key={index} />
                ))}
              </div>
            }
          >
            <BestSellerProducts />
          </Suspense>
        </section>
      </div>
    </SiteShell>
  );
}