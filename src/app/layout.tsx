import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/app/Providers';

export const metadata: Metadata = {
  title: {
    default: 'Fresh Fruit',
    template: '%s | Fresh Fruit',
  },
  description:
    'Fresh Fruit là web app bán trái cây với auth, CRUD, dashboard, báo cáo và API routes trên Next.js.',
  openGraph: {
    title: 'Fresh Fruit',
    description: 'Web app bán trái cây với auth, CRUD, dashboard và báo cáo.',
    url: 'http://localhost:3000',
    siteName: 'Fresh Fruit',
    locale: 'vi_VN',
    type: 'website',
  },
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
