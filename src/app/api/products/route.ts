import { NextResponse } from 'next/server';
import { access } from 'node:fs/promises';
import path from 'node:path';
import db from '@/lib/db';
import { ANH_SAN_PHAM, layAnhSanPham, type AnhSanPhamKey } from '@/data/san-pham/anh-san-pham';

const PRODUCTS_REVALIDATE_SECONDS = 60;
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=1200&q=80';

const LOCAL_IMAGE_MAP: Record<string, string> = {
  'apple.jpg': 'https://images.unsplash.com/photo-1579613832125-5d34a13ffe2a?auto=format&fit=crop&w=800&q=80',
  'banana.jpg': 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80',
  'orange.jpg': 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=800&q=80',
  'mango.jpg': 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80',
  'strawberry.jpg': 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
  'coconut.jpg': 'https://images.pexels.com/photos/533331/pexels-photo-533331.jpeg?auto=format&fit=crop&w=800&q=80',
};

const CLEAN_PRODUCT_NAME_MAP: Record<string, string> = {
  P001: 'Táo đỏ',
  P002: 'Chuối tiêu',
  P003: 'Cam sành',
  P004: 'Xoài cát',
  P005: 'Dâu tây',
  P006: 'Dừa tươi',
};

const CLEAN_PRODUCT_DESCRIPTION_MAP: Record<string, string> = {
  P001: 'Táo đỏ ngọt, tươi',
  P002: 'Chuối tiêu chín vàng',
  P003: 'Cam sành trái to',
  P004: 'Xoài cát thơm ngọt',
  P005: 'Dâu tây sạch',
  P006: 'Dừa xiêm tươi',
};

const CLEAN_PRODUCT_ORIGIN_MAP: Record<string, string> = {
  P001: 'New Zealand',
  P002: 'Việt Nam',
  P003: 'Việt Nam',
  P004: 'Việt Nam',
 P005: 'Hàn Quốc',
  P006: 'Bến Tre',
};

const CLEAN_PRODUCT_SUPPLIER_MAP: Record<string, string> = {
  P001: 'New Zealand',
  P002: 'Việt Nam',
  P003: 'Việt Nam',
  P004: 'Việt Nam',
  P005: 'Hàn Quốc',
  P006: 'Bến Tre',
};

function normalizeRawImageValue(imageValue: string | null | undefined): string {
  if (typeof imageValue !== 'string') return '';
  return imageValue.trim().replace(/^['"]|['"]$/g, '');
}

function isImageKey(value: string): value is AnhSanPhamKey {
  return value in ANH_SAN_PHAM;
}

async function ensureImageUrl(imageValue: string | null | undefined) {
  const value = normalizeRawImageValue(imageValue);
  if (!value) return FALLBACK_IMAGE;

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.startsWith('//')) {
    return `https:${value}`;
  }

  if (isImageKey(value)) {
    return layAnhSanPham(value);
  }

  const normalizedPath = value.startsWith('/') ? value : `/images/products/${value}`;
  const filePath = path.join(process.cwd(), 'public', normalizedPath.replace(/^\/+/, '').replace(/\//g, path.sep));

  try {
    await access(filePath);
    return normalizedPath;
  } catch {
    const fallbackFromLocalName = LOCAL_IMAGE_MAP[path.basename(normalizedPath)];
    return fallbackFromLocalName ?? FALLBACK_IMAGE;
  }
}

export async function GET() {
  try {
    const rows = await db.query<any[]>(`
      SELECT TOP 100
        CAST(productId AS VARCHAR(50)) AS id,
        productName AS name,
        description,
        price,
        origin,
        weight,
        imageUrl,
        status,
        stock,
        discountPercent
      FROM products
      WHERE isActive = 1
      ORDER BY createdAt DESC
    `);

    // Keep the raw DB imageUrl value available and expose the same value as image.
    // This ensures the frontend displays the exact URL stored in the database.
    const normalized = rows.map((r) => {
      const status = String(r.status ?? '').trim().toLowerCase();
      const productId = String(r.id ?? '').trim();
      const rawName = String(r.name ?? '');
      const rawDescription = String(r.description ?? '');
      const rawOrigin = String(r.origin ?? '');
      const normalizedName = CLEAN_PRODUCT_NAME_MAP[productId] ?? rawName;
      const normalizedDescription = CLEAN_PRODUCT_DESCRIPTION_MAP[productId] ?? rawDescription;
      const normalizedOrigin = CLEAN_PRODUCT_ORIGIN_MAP[productId] ?? rawOrigin;
      const normalizedSupplier = CLEAN_PRODUCT_SUPPLIER_MAP[productId] ?? rawOrigin;

      return {
        ...r,
        name: normalizedName,
        description: normalizedDescription,
        origin: normalizedOrigin,
        imageUrl: normalizeRawImageValue(r.imageUrl as string | null | undefined),
        image: normalizeRawImageValue(r.imageUrl as string | null | undefined),
        unit: String(r.weight ?? 'kg'),
        supplier: normalizedSupplier,
        category: status,
        isOnSale: status === 'sale',
        isBestSeller: status === 'hot',
        isNewArrival: status === 'new',
        isOrganic: false,
      };
    });

    return NextResponse.json({ data: normalized }, { status: 200, headers: { 'Cache-Control': `public, s-maxage=${PRODUCTS_REVALIDATE_SECONDS}` } });
  } catch (error) {
    console.error('Error querying products:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}