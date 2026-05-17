import { NextRequest, NextResponse } from 'next/server';
import {
  getReviewsByProduct,
  createReview,
  hasUserReviewedProduct,
  getProductRatingSummary,
} from '@/data/mockDb';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get('productId');
  if (!productId)
    return NextResponse.json(
      { success: false, message: 'productId required' },
      { status: 400 }
    );

  const reviews = getReviewsByProduct(productId);
  const summary = getProductRatingSummary(productId);
  return NextResponse.json({ success: true, data: reviews, summary });
}

export async function POST(req: NextRequest) {
  const user = await getAuthenticatedUserFromRequest(req);
  if (!user)
    return NextResponse.json(
      { success: false, message: 'Vui lòng đăng nhập để đánh giá' },
      { status: 401 }
    );

  const body = (await req.json()) as {
    productId?: string;
    rating?: number;
    comment?: string;
  };
  const { productId, rating, comment } = body;

  if (!productId)
    return NextResponse.json(
      { success: false, message: 'productId required' },
      { status: 400 }
    );
  if (!rating || rating < 1 || rating > 5)
    return NextResponse.json(
      { success: false, message: 'Đánh giá từ 1-5 sao' },
      { status: 400 }
    );
  if (!comment?.trim())
    return NextResponse.json(
      { success: false, message: 'Vui lòng nhập nhận xét' },
      { status: 400 }
    );

  if (hasUserReviewedProduct(user.id, productId)) {
    return NextResponse.json(
      { success: false, message: 'Bạn đã đánh giá sản phẩm này rồi' },
      { status: 400 }
    );
  }

  const review = createReview({
    productId,
    userId: user.id,
    userName: user.name || user.email || 'Khách hàng',
    rating,
    comment: comment.trim(),
  });

  return NextResponse.json({
    success: true,
    data: review,
    message: 'Cảm ơn bạn đã đánh giá!',
  });
}
