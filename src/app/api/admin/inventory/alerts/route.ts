import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import {
  getLowStockProducts,
  getOutOfStockProducts,
  LOW_STOCK_THRESHOLD,
} from '@/data/mockDb';

export async function GET(req: NextRequest) {
  const user = await getAuthenticatedUserFromRequest(req);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  const lowStock = getLowStockProducts();
  const outOfStock = getOutOfStockProducts();

  return NextResponse.json({
    data: {
      threshold: LOW_STOCK_THRESHOLD,
      lowStock: lowStock.map((p) => ({
        id: p.productId,
        name: p.productName,
        stock: p.stock,
        imageUrl: p.imageUrl,
      })),
      outOfStock: outOfStock.map((p) => ({
        id: p.productId,
        name: p.productName,
        stock: 0,
        imageUrl: p.imageUrl,
      })),
    },
  });
}
