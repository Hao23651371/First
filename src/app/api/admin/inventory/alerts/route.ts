import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { ProductModel } from '@/lib/models/Product';

const LOW_STOCK_THRESHOLD = 10;

export async function GET(req: NextRequest) {
  const user = await getAuthenticatedUserFromRequest(req);
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
  }

  await connectDB();

  const [lowStock, outOfStock] = await Promise.all([
    ProductModel.find({
      isActive: true,
      stock: { $gt: 0, $lte: LOW_STOCK_THRESHOLD },
    }).lean(),
    ProductModel.find({ isActive: true, stock: 0 }).lean(),
  ]);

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
