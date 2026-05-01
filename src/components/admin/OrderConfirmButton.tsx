'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface OrderConfirmButtonProps {
  orderId: string;
  currentStatus: string;
  onConfirmed?: (newStatus: string) => void;
}

export default function OrderConfirmButton({
  orderId,
  currentStatus,
  onConfirmed,
}: OrderConfirmButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleConfirm = async () => {
    try {
      setIsLoading(true);
      setError('');
      setSuccess(false);

      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          orderStatus: 'confirmed',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to confirm order');
      }

      setSuccess(true);
      onConfirmed?.('confirmed');
      // Refresh server-side data so admin list reflects updated status
      try {
        router.refresh();
      } catch (e) {
        // ignore if refresh isn't available
      }

      // Reset success message after 2 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 2000);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Có lỗi xảy ra';
      setError(message);
      console.error('Confirm error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (currentStatus === 'confirmed' || currentStatus === 'shipping' || currentStatus === 'completed') {
    return (
      <span className="inline-block text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-700">
        ✓ Đã xác nhận
      </span>
    );
  }

  return (
    <div>
      {error && (
        <div className="mb-2 text-xs text-red-600">{error}</div>
      )}
      {success && (
        <div className="mb-2 text-xs text-green-600">✓ Đã xác nhận!</div>
      )}
      <button
        onClick={handleConfirm}
        disabled={isLoading || success}
        className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full transition ${
          isLoading || success
            ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
            : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
        }`}
      >
        {isLoading ? 'Đang xử lý...' : 'Xác nhận'}
      </button>
    </div>
  );
}
