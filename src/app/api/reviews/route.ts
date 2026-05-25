import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

interface Review {
  reviewId: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const g = global as typeof global & { _reviews?: Review[] };

const defaultReviews: Review[] = [
  {
    reviewId: 'R001',
    productId: 'P001',
    userId: 'U002',
    userName: 'Nguyễn Văn A',
    rating: 5,
    comment: 'Sản phẩm tươi ngon, giao hàng nhanh! Rất hài lòng.',
    createdAt: '2025-04-10T08:00:00Z',
  },
  {
    reviewId: 'R002',
    productId: 'P001',
    userId: 'U003',
    userName: 'Trần Thị B',
    rating: 4,
    comment: 'Táo ngọt, tươi. Hộp đóng gói đẹp, sẽ mua lại.',
    createdAt: '2025-04-12T10:30:00Z',
  },
  {
    reviewId: 'R003',
    productId: 'P002',
    userId: 'U002',
    userName: 'Nguyễn Văn A',
    rating: 5,
    comment: 'Cam rất ngọt, nhiều nước. Tuyệt vời!',
    createdAt: '2025-04-15T14:00:00Z',
  },
];

function getReviews(): Review[] {
  return (g._reviews ??= structuredClone(defaultReviews));
}

function getReviewsByProduct(productId: string): Review[] {
  return getReviews()
    .filter((r) => r.productId === productId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function getProductRatingSummary(productId: string): {
  average: number;
  count: number;
} {
  const reviews = getReviewsByProduct(productId);
  if (reviews.length === 0) return { average: 0, count: 0 };
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return { average: Math.round(avg * 10) / 10, count: reviews.length };
}

function hasUserReviewedProduct(userId: string, productId: string): boolean {
  return getReviews().some(
    (r) => r.userId === userId && r.productId === productId
  );
}

function createReview(review: Omit<Review, 'reviewId' | 'createdAt'>): Review {
  const newReview: Review = {
    reviewId: `R${Date.now()}`,
    ...review,
    createdAt: new Date().toISOString(),
  };
  getReviews().unshift(newReview);
  return newReview;
}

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
