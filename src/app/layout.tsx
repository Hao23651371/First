import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fresh Fruit',
  description: 'Fresh Fruit web app',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}