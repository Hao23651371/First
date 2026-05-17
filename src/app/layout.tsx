import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/app/Providers';

export const metadata: Metadata = {
  title: {
    default: 'Fresh Fruit - Trái cây tươi ngon',
    template: '%s | Fresh Fruit',
  },
  description:
    'Fresh Fruit – Mua trái cây tươi nhập khẩu và trong nước, giao hàng nhanh tận nhà. Chất lượng đảm bảo, giá tốt nhất.',
  keywords: [
    'trái cây tươi',
    'mua trái cây online',
    'fresh fruit',
    'rau củ quả',
    'giao hàng tận nhà',
  ],
  openGraph: {
    title: 'Fresh Fruit - Trái cây tươi ngon',
    description:
      'Mua trái cây tươi nhập khẩu và trong nước, giao hàng nhanh tận nhà.',
    url: 'http://localhost:3000',
    siteName: 'Fresh Fruit',
    locale: 'vi_VN',
    type: 'website',
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Fresh Fruit',
  },
};

export const viewport: Viewport = {
  themeColor: '#16a34a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
