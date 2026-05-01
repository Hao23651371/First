import type { Metadata } from 'next';
import './globals.css';
import { HydrateStore } from '@/components/app/HydrateStore';

export const metadata: Metadata = {
  title: 'Fresh Fruit',
  description: 'Fresh Fruit web app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <HydrateStore />
        {children}
      </body>
    </html>
  );
}