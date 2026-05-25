'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SiteShell } from '@/components/user/SiteShell';
import { useAppStore } from '@/store/store';
import { useAuth } from '@/hooks/useAuth';
import { checkoutSchema, type CheckoutFormValues } from '@/lib/schemas';

/* eslint-disable @typescript-eslint/no-explicit-any */

type CheckoutStep = 'shipping' | 'payment' | 'review';

const SHIPPING_METHODS = [
  {
    id: 'standard',
    label: 'Giao hàng tiêu chuẩn',
    description: 'Nhận hàng trong 2-3 ngày làm việc',
    fee: 30000,
  },
  {
    id: 'express',
    label: 'Giao hàng nhanh',
    description: 'Nhận hàng trong 24 giờ',
    fee: 50000,
  },
  {
    id: 'free',
    label: 'Giao hàng tiết kiệm',
    description: 'Miễn phí cho đơn từ 200.000đ',
    fee: 0,
    minOrder: 200000,
  },
] as const;

const PAYMENT_METHODS = [
  {
    id: 'cod',
    label: 'Thanh toán khi nhận hàng',
    description: 'Phù hợp đơn hàng toàn quốc',
    icon: '💵',
  },
  {
    id: 'vnpay',
    label: 'VNPay',
    description: 'ATM nội địa / QR / Ví điện tử – thanh toán ngay',
    icon: '🏧',
  },
  {
    id: 'bank',
    label: 'Chuyển khoản ngân hàng',
    description: 'Xác nhận tự động sau khi chuyển',
    icon: '🏦',
  },
  {
    id: 'momo',
    label: 'Ví Momo',
    description: 'Thanh toán nhanh trong 1 chạm',
    icon: '📱',
  },
  {
    id: 'card',
    label: 'Thẻ tín dụng/Ghi nợ',
    description: 'Hỗ trợ Visa, Mastercard',
    icon: '💳',
  },
] as const;

const STEPS: { id: CheckoutStep; title: string }[] = [
  { id: 'shipping', title: 'Giao hàng' },
  { id: 'payment', title: 'Thanh toán' },
  { id: 'review', title: 'Xác nhận' },
];

function formatVnd(value: number): string {
  return `${value.toLocaleString('vi-VN')}đ`;
}

export default function CheckoutPage() {
  const cartItems = useAppStore((s) => s.cartItems);
  const clearCart = useAppStore((s) => s.clearCart);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [checkoutSingle, setCheckoutSingle] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const orderPlacedRef = useRef(false);

  const {
    register,
    trigger,
    getValues,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      address: '',
      ward: '',
      district: '',
      province: '',
    },
  });
  const checkoutForm = watch();
  const [selectedShipping, setSelectedShipping] =
    useState<(typeof SHIPPING_METHODS)[number]['id']>('standard');
  const [selectedPayment, setSelectedPayment] =
    useState<(typeof PAYMENT_METHODS)[number]['id']>('cod');

  useEffect(() => {
    if (!user) return;

    const currentValues = getValues();
    if (!currentValues.fullName) {
      setValue('fullName', user.name || '', {
        shouldValidate: true,
        shouldDirty: false,
      });
    }
    if (!currentValues.phone) {
      setValue('phone', user.phone || '', {
        shouldValidate: true,
        shouldDirty: false,
      });
    }
    if (!currentValues.email) {
      setValue('email', user.email || '', {
        shouldValidate: true,
        shouldDirty: false,
      });
    }
    if (!currentValues.address) {
      setValue('address', user.address || '', {
        shouldValidate: true,
        shouldDirty: false,
      });
    }
  }, [getValues, setValue, user]);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('checkoutSingle');
      if (raw) setCheckoutSingle(JSON.parse(raw));
    } catch {
      // ignore
    }

    return () => {
      if (!orderPlacedRef.current) {
        try {
          sessionStorage.removeItem('checkoutSingle');
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const items = (checkoutSingle ? [checkoutSingle] : cartItems) as any[];
  const subtotal = items.reduce(
    (t, i) => t + (i.price || 0) * (i.quantity || 1),
    0
  );
  const shippingInfo =
    SHIPPING_METHODS.find((method) => method.id === selectedShipping) ??
    SHIPPING_METHODS[0];
  const shippingFee = shippingInfo.fee;
  const total = subtotal + shippingFee - couponDiscount;

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponError('');
    setCouponSuccess('');
    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode.trim(), orderTotal: subtotal }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setCouponError(data.message || 'Mã không hợp lệ');
        setCouponDiscount(0);
        setAppliedCoupon('');
      } else {
        setCouponDiscount(data.coupon.discount);
        setAppliedCoupon(data.coupon.code);
        setCouponSuccess(data.message);
      }
    } catch {
      setCouponError('Có lỗi khi kiểm tra mã');
    }
  };

  const handleRemoveCoupon = () => {
    setCouponCode('');
    setCouponDiscount(0);
    setAppliedCoupon('');
    setCouponError('');
    setCouponSuccess('');
  };

  const isShippingValid = isValid;

  const validateShippingStep = async () => {
    const isValidStep = await trigger([
      'fullName',
      'phone',
      'email',
      'address',
      'ward',
      'district',
      'province',
    ]);
    if (!isValidStep) {
      setStep('shipping');
    }
    return isValidStep;
  };

  const handleMoveStep = async (nextStep: CheckoutStep) => {
    if (nextStep === 'shipping') {
      setStep('shipping');
      return;
    }

    if (!(await validateShippingStep())) {
      return;
    }

    setStep(nextStep);
  };

  const handlePlaceOrder = async () => {
    if (!isAuthenticated || !user) {
      setError('Vui lòng đăng nhập để đặt hàng');
      return;
    }

    if (!(await validateShippingStep())) {
      setError('Vui lòng điền đầy đủ thông tin giao hàng');
      return;
    }

    if (items.length === 0) {
      setError('Giỏ hàng trống');
      return;
    }

    const values = getValues();
    const customerId = user.id;
    const orderItems = items.map((item) => ({
      productId: item.id || item.productId,
      productName: item.name || item.productName,
      quantity: item.quantity,
      unitPrice: item.price || item.unitPrice,
      lineTotal: (item.price || item.unitPrice) * item.quantity,
      discount: 0,
      image: item.image,
    }));

    const orderPayload = {
      customerId,
      fullName: values.fullName,
      phone: values.phone,
      email: values.email,
      address: `${values.address}, ${values.ward}, ${values.district}, ${values.province}`,
      items: orderItems,
      totalAmount: total,
      paymentMethod: selectedPayment.toUpperCase(),
      paymentStatus: 'unpaid',
      shippingMethod: selectedShipping,
      couponCode: appliedCoupon || undefined,
      couponDiscount: couponDiscount || 0,
      note: '',
    };

    try {
      setIsLoading(true);
      setError('');

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create order');
      }

      const result = await response.json();
      const createdOrder = result.data;

      const lastOrderData = {
        id: createdOrder.id,
        code: createdOrder.code,
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        address: `${values.address}, ${values.ward}, ${values.district}, ${values.province}`,
        items: createdOrder.items,
        subtotal,
        shipping: shippingFee,
        total,
        status: createdOrder.status,
        paymentMethod: selectedPayment,
        createdAt: createdOrder.createdAt,
      };

      try {
        sessionStorage.setItem('lastOrder', JSON.stringify(lastOrderData));
      } catch {
        // ignore
      }

      if (!checkoutSingle) clearCart();
      orderPlacedRef.current = true;

      try {
        sessionStorage.removeItem('checkoutSingle');
      } catch {
        // ignore
      }

      // VNPay: redirect sang cổng thanh toán
      if (selectedPayment === 'vnpay') {
        const vnpRes = await fetch('/api/payment/vnpay/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            orderCode: createdOrder.code,
            amount: total,
          }),
        });
        if (vnpRes.ok) {
          const vnpData = (await vnpRes.json()) as { paymentUrl?: string };
          if (vnpData.paymentUrl) {
            window.location.href = vnpData.paymentUrl;
            return;
          }
        }
        // Fallback nếu lỗi tạo URL VNPay
        setError(
          'Không thể kết nối VNPay. Vui lòng thử lại hoặc chọn phương thức khác.'
        );
        setIsLoading(false);
        return;
      }

      router.push('/order-success');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Có lỗi xảy ra khi đặt hàng';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-2 border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">
              Vui lòng đăng nhập để thanh toán
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Thông tin tài khoản sẽ tự động điền sau khi bạn đăng nhập.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex rounded-full bg-green-700 px-8 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Đăng nhập ngay
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  if (items.length === 0 && !checkoutSingle) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-3xl border-2 border-dashed border-gray-300 bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900">
              Giỏ hàng đang trống
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Bạn hãy chọn thêm sản phẩm để tiếp tục thanh toán.
            </p>
            <Link
              href="/products"
              className="mt-6 inline-flex rounded-full bg-green-700 px-8 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              Quay lại mua sắm
            </Link>
          </div>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <div className="min-h-[calc(100vh-64px)] bg-gradient-to-b from-green-50/70 via-white to-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-6 rounded-2xl border border-green-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {STEPS.map((item, index) => {
                const isActive = step === item.id;
                const isDone =
                  STEPS.findIndex((entry) => entry.id === step) > index;

                return (
                  <div key={item.id} className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        void handleMoveStep(item.id);
                      }}
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition ${
                        isActive
                          ? 'bg-green-700 text-white'
                          : isDone
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {index + 1}
                    </button>
                    <span
                      className={`text-sm font-semibold ${isActive ? 'text-green-700' : 'text-gray-500'}`}
                    >
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
            <section className="space-y-6">
              {step === 'shipping' && (
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h1 className="text-2xl font-bold text-gray-900">
                    Thông tin giao hàng
                  </h1>
                  <p className="mt-1 text-sm text-gray-500">
                    Nhập đầy đủ thông tin để đảm bảo giao đúng địa chỉ.
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <input
                        {...register('fullName')}
                        placeholder="Họ và tên"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        {...register('phone')}
                        placeholder="Số điện thoại"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        {...register('email')}
                        placeholder="Email"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <input
                        {...register('address')}
                        placeholder="Số nhà, tên đường"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600"
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.address.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        {...register('ward')}
                        placeholder="Phường/Xã"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600"
                      />
                      {errors.ward && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.ward.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <input
                        {...register('district')}
                        placeholder="Quận/Huyện"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600"
                      />
                      {errors.district && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.district.message}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <select
                        {...register('province')}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600"
                      >
                        <option value="">Chọn Tỉnh/Thành phố</option>
                        <option value="Hà Nội">Hà Nội</option>
                        <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                        <option value="Đà Nẵng">Đà Nẵng</option>
                        <option value="Hải Phòng">Hải Phòng</option>
                      </select>
                      {errors.province && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.province.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <h2 className="mt-8 text-lg font-bold text-gray-900">
                    Phương thức vận chuyển
                  </h2>
                  <div className="mt-3 space-y-3">
                    {SHIPPING_METHODS.map((method) => {
                      const minOrder =
                        'minOrder' in method ? method.minOrder : undefined;
                      const isAvailable = !minOrder || subtotal >= minOrder;
                      const isSelected = selectedShipping === method.id;

                      return (
                        <label
                          key={method.id}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                            isSelected
                              ? 'border-green-300 bg-green-50'
                              : 'border-gray-200 bg-white'
                          } ${isAvailable ? 'hover:border-green-200' : 'cursor-not-allowed opacity-50'}`}
                        >
                          <input
                            type="radio"
                            checked={isSelected}
                            onChange={() => {
                              if (isAvailable) setSelectedShipping(method.id);
                            }}
                          />
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-800">
                              {method.label}
                            </p>
                            <p className="text-xs text-gray-500">
                              {method.description}
                            </p>
                          </div>
                          <p className="text-sm font-bold text-green-700">
                            {method.fee === 0
                              ? 'Miễn phí'
                              : `+ ${formatVnd(method.fee)}`}
                          </p>
                        </label>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => handleMoveStep('payment')}
                      disabled={!isShippingValid}
                      className="rounded-full bg-green-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Tiếp tục sang thanh toán
                    </button>
                  </div>
                </div>
              )}

              {step === 'payment' && (
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Chọn phương thức thanh toán
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Bạn có thể thay đổi lại trước khi xác nhận đặt hàng.
                  </p>

                  <div className="mt-6 space-y-3">
                    {PAYMENT_METHODS.map((method) => {
                      const isSelected = method.id === selectedPayment;

                      return (
                        <label
                          key={method.id}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                            isSelected
                              ? 'border-green-300 bg-green-50'
                              : 'border-gray-200 bg-white hover:border-green-200'
                          }`}
                        >
                          <input
                            type="radio"
                            checked={isSelected}
                            onChange={() => setSelectedPayment(method.id)}
                          />
                          <span className="text-xl" aria-hidden="true">
                            {method.icon}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              {method.label}
                            </p>
                            <p className="text-xs text-gray-500">
                              {method.description}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-wrap justify-end gap-3">
                    <button
                      onClick={() => {
                        void handleMoveStep('shipping');
                      }}
                      className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                    >
                      Quay lại
                    </button>
                    <button
                      onClick={() => {
                        void handleMoveStep('review');
                      }}
                      className="rounded-full bg-green-700 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
                    >
                      Xem lại đơn hàng
                    </button>
                  </div>
                </div>
              )}

              {step === 'review' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          Thông tin nhận hàng
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
                          {checkoutForm.fullName} | {checkoutForm.phone}
                        </p>
                        <p className="text-sm text-gray-600">
                          {checkoutForm.email}
                        </p>
                        <p className="text-sm text-gray-600">
                          {checkoutForm.address}, {checkoutForm.ward},{' '}
                          {checkoutForm.district}, {checkoutForm.province}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          void handleMoveStep('shipping');
                        }}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                      >
                        Chỉnh sửa
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          Thanh toán
                        </h3>
                        <p className="mt-2 text-sm text-gray-600">
                          {
                            PAYMENT_METHODS.find(
                              (method) => method.id === selectedPayment
                            )?.label
                          }
                        </p>
                        <p className="text-sm text-gray-500">
                          {
                            PAYMENT_METHODS.find(
                              (method) => method.id === selectedPayment
                            )?.description
                          }
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          void handleMoveStep('payment');
                        }}
                        className="text-sm font-semibold text-green-700 hover:text-green-800"
                      >
                        Chỉnh sửa
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900">
                      Sản phẩm đặt mua
                    </h3>
                    <div className="mt-4 space-y-3">
                      {items.map((item, index) => (
                        <div
                          key={`${item.id ?? item.productId}-${index}`}
                          className="flex items-center gap-3 border-b border-gray-100 pb-3 last:border-b-0 last:pb-0"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-14 w-14 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-gray-800">
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              Số lượng: {item.quantity}
                            </p>
                          </div>
                          <p className="text-sm font-bold text-gray-800">
                            {formatVnd(
                              (item.price || 0) * (item.quantity || 1)
                            )}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-wrap justify-end gap-3">
                    <button
                      onClick={() => {
                        void handleMoveStep('payment');
                      }}
                      disabled={isLoading}
                      className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                      Quay lại
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      disabled={isLoading}
                      className="rounded-full bg-gradient-to-r from-green-700 to-emerald-600 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:from-green-800 hover:to-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading
                        ? 'Đang xử lý...'
                        : selectedPayment === 'vnpay'
                          ? 'Thanh toán qua VNPay →'
                          : 'Xác nhận đặt hàng'}
                    </button>
                  </div>
                </div>
              )}
            </section>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="text-lg font-bold text-gray-900">
                  Tóm tắt đơn hàng
                </h2>

                <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
                  {items.map((item, index) => (
                    <div
                      key={`${item.id ?? item.productId}-summary-${index}`}
                      className="flex items-center justify-between gap-2 text-sm text-gray-700"
                    >
                      <p className="line-clamp-2 flex-1">
                        {item.name} x {item.quantity}
                      </p>
                      <p className="font-semibold text-gray-800">
                        {formatVnd((item.price || 0) * (item.quantity || 1))}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Coupon */}
                <div className="mt-4 border-t border-gray-200 pt-4">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-3 py-2">
                      <div>
                        <p className="text-xs font-semibold text-green-700">
                          Mã: {appliedCoupon}
                        </p>
                        <p className="text-xs text-green-600">
                          {couponSuccess}
                        </p>
                      </div>
                      <button
                        onClick={handleRemoveCoupon}
                        className="text-xs text-red-500 underline"
                      >
                        Xóa
                      </button>
                    </div>
                  ) : (
                    <div>
                      <p className="mb-2 text-xs font-semibold text-gray-600">
                        Mã giảm giá
                      </p>
                      <div className="flex gap-2">
                        <input
                          value={couponCode}
                          onChange={(e) =>
                            setCouponCode(e.target.value.toUpperCase())
                          }
                          onKeyDown={(e) =>
                            e.key === 'Enter' && handleApplyCoupon()
                          }
                          placeholder="Nhập mã..."
                          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-500"
                        />
                        <button
                          onClick={handleApplyCoupon}
                          className="rounded-lg bg-green-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-green-800"
                        >
                          Áp dụng
                        </button>
                      </div>
                      {couponError && (
                        <p className="mt-1 text-xs text-red-600">
                          {couponError}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-sm">
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Tạm tính</span>
                    <span>{formatVnd(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Vận chuyển</span>
                    <span
                      className={
                        shippingFee === 0 ? 'font-semibold text-green-700' : ''
                      }
                    >
                      {shippingFee === 0 ? 'Miễn phí' : formatVnd(shippingFee)}
                    </span>
                  </div>
                  {couponDiscount > 0 && (
                    <div className="flex items-center justify-between font-semibold text-green-700">
                      <span>Giảm giá ({appliedCoupon})</span>
                      <span>- {formatVnd(couponDiscount)}</span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-end justify-between border-t border-gray-200 pt-4">
                  <span className="text-sm font-semibold text-gray-700">
                    Tổng thanh toán
                  </span>
                  <span className="text-2xl font-black text-green-700">
                    {formatVnd(total)}
                  </span>
                </div>

                <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 px-3 py-3 text-xs font-medium text-blue-900">
                  Thanh toán an toàn với SSL 256-bit và bảo mật thông tin khách
                  hàng.
                </div>

                <Link
                  href="/products"
                  onClick={() => {
                    try {
                      sessionStorage.removeItem('checkoutSingle');
                    } catch {
                      // ignore
                    }
                  }}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Tiếp tục mua sắm
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
