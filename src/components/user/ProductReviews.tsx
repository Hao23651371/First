'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/ui/Toast';

interface Review {
  reviewId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface RatingSummary {
  average: number;
  count: number;
}

function StarRating({
  value,
  onChange,
  readonly = false,
}: {
  value: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
}) {
  const [hovered, setHovered] = useState(0);
  const display = readonly ? value : hovered || value;
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => !readonly && setHovered(0)}
          className={`text-2xl transition ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
          aria-label={`${star} sao`}
        >
          <span
            className={star <= display ? 'text-amber-400' : 'text-neutral-300'}
          >
            ★
          </span>
        </button>
      ))}
    </div>
  );
}

export function ProductReviews({ productId }: { productId: string }) {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [summary, setSummary] = useState<RatingSummary>({
    average: 0,
    count: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);

  const fetchReviews = useCallback(async () => {
    try {
      const res = await fetch(
        `/api/reviews?productId=${encodeURIComponent(productId)}`
      );
      if (!res.ok) return;
      const data = await res.json();
      setReviews(data.data ?? []);
      setSummary(data.summary ?? { average: 0, count: 0 });
      if (user?.id) {
        setHasReviewed(
          (data.data ?? []).some((r: Review) => r.userId === user.id)
        );
      }
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, [productId, user?.id]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      showToast('Vui lòng nhập nhận xét', 'warning');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, rating, comment }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.message || 'Không thể gửi đánh giá', 'error');
      } else {
        showToast(data.message || 'Đã gửi đánh giá!', 'success');
        setComment('');
        setRating(5);
        fetchReviews();
      }
    } catch {
      showToast('Có lỗi xảy ra', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const ratingBars = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    const pct = summary.count > 0 ? (count / summary.count) * 100 : 0;
    return { star, count, pct };
  });

  return (
    <div className="rounded-[32px] border border-neutral-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold text-neutral-900">
        Đánh giá sản phẩm
      </h2>

      {/* Summary */}
      {summary.count > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-8">
          <div className="text-center">
            <p className="text-6xl font-black text-amber-500">
              {summary.average.toFixed(1)}
            </p>
            <StarRating value={Math.round(summary.average)} readonly />
            <p className="mt-1 text-sm text-neutral-500">
              {summary.count} đánh giá
            </p>
          </div>
          <div className="flex-1 space-y-1 min-w-[200px]">
            {ratingBars.map(({ star, count, pct }) => (
              <div key={star} className="flex items-center gap-2 text-sm">
                <span className="w-4 text-right text-neutral-600">{star}</span>
                <span className="text-amber-400">★</span>
                <div className="flex-1 rounded-full bg-neutral-200">
                  <div
                    className="h-2 rounded-full bg-amber-400 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-5 text-neutral-500">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Write review */}
      {isAuthenticated && !hasReviewed && (
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-2xl border border-green-100 bg-green-50 p-5"
        >
          <h3 className="mb-3 font-semibold text-neutral-800">
            Viết đánh giá của bạn
          </h3>
          <div className="mb-3">
            <label className="mb-1 block text-sm text-neutral-600">
              Số sao
            </label>
            <StarRating value={rating} onChange={setRating} />
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..."
            rows={3}
            className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm outline-none transition focus:border-green-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="mt-3 rounded-full bg-green-700 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-50"
          >
            {submitting ? 'Đang gửi...' : 'Gửi đánh giá'}
          </button>
        </form>
      )}

      {isAuthenticated && hasReviewed && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          Bạn đã đánh giá sản phẩm này rồi. Cảm ơn!
        </div>
      )}

      {!isAuthenticated && (
        <div className="mb-6 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
          <a href="/login" className="font-semibold text-green-700 underline">
            Đăng nhập
          </a>{' '}
          để viết đánh giá.
        </div>
      )}

      {/* Reviews list */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-2xl bg-neutral-100"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-center text-neutral-500 py-8">
          Chưa có đánh giá nào. Hãy là người đầu tiên!
        </p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.reviewId}
              className="rounded-2xl border border-neutral-100 bg-neutral-50 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-green-700 text-sm font-bold text-white">
                    {review.userName[0]?.toUpperCase() ?? '?'}
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-800">
                      {review.userName}
                    </p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span
                          key={s}
                          className={
                            s <= review.rating
                              ? 'text-amber-400'
                              : 'text-neutral-300'
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-neutral-400">
                  {new Date(review.createdAt).toLocaleDateString('vi-VN')}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-neutral-700">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
