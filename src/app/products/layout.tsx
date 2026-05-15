import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sản phẩm',
  description:
    'Khám phá hàng trăm loại trái cây tươi ngon, nhập khẩu và nội địa tại Fresh Fruit.',
  openGraph: {
    title: 'Sản phẩm tươi ngon | Fresh Fruit',
    description: 'Trái cây tươi chọn lọc, giao hàng tận nơi.',
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
