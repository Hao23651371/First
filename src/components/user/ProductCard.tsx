import Image from 'next/image';

type ProductCardProps = {
  name: string;
  price: number;
  image: string;
};

export function ProductCard({ name, price, image }: ProductCardProps) {
  return (
    <div className="group rounded-2xl border bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl bg-gray-50">
        <Image src={image} alt={name} fill sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw" className="object-contain p-4 transition-transform duration-300 group-hover:scale-110" />
      </div>
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="my-2 font-bold text-orange-500">{price.toLocaleString()}/kg</p>
      <button className="w-full rounded-xl bg-green-500 py-2.5 font-semibold text-white transition hover:bg-green-600">Add to Cart</button>
    </div>
  );
}