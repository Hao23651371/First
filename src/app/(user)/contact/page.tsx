'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import { SiteShell } from '@/components/user/SiteShell';

const CONTACT_INFO = {
  phone: '0939389592',
  email: 'nguyendoanhkiet26@gmail.com',
  address: '12 Nguyễn Văn Bảo, Hạnh Thông, Hồ Chí Minh',
  hours: 'Thứ 2 - Thứ 6: 8:00 - 18:00\nThứ 7 - Chủ nhật: 9:00 - 17:00',
};

type ContactFormState = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type SubmitState = {
  isSubmitting: boolean;
  error: string | null;
  success: boolean;
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitState, setSubmitState] = useState<SubmitState>({
    isSubmitting: false,
    error: null,
    success: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState({ isSubmitting: true, error: null, success: false });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitState({
          isSubmitting: false,
          error: data.error || 'Có lỗi xảy ra. Vui lòng thử lại.',
          success: false,
        });
        return;
      }

      setSubmitState({
        isSubmitting: false,
        error: null,
        success: true,
      });

      // Reset form after successful submission
      setForm({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitState({ isSubmitting: false, error: null, success: false });
      }, 5000);
    } catch {
      setSubmitState({
        isSubmitting: false,
        error: 'Có lỗi xảy ra. Vui lòng thử lại.',
        success: false,
      });
    }
  };

  return (
    <SiteShell>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-green-700 to-green-600 py-16 md:py-24">
        <Image
          src="/images/TaoMy.png"
          alt="Contact background"
          fill
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-700/90 via-green-600/85 to-green-500/80" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-100">Liên hệ với chúng tôi</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-white md:text-5xl">Chúng tôi luôn lắng nghe</h1>
            <p className="mt-4 text-lg text-green-50">
              Có bất kỳ câu hỏi nào? Hãy liên hệ ngay với Fresh Fruit. Đội ngũ hỗ trợ của chúng tôi sẵn sàng giúp bạn.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Form & Contact Info Grid */}
        <section className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Contact Form */}
          <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold text-neutral-900">Gửi tin nhắn cho chúng tôi</h2>
            <p className="mt-2 text-neutral-600">
              Điền form dưới đây và chúng tôi sẽ liên hệ bạn trong thời gian sớm nhất.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleInputChange}
                  placeholder="Nguyễn Văn A"
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  disabled={submitState.isSubmitting}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  placeholder="abc@gmail.com"
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  disabled={submitState.isSubmitting}
                />
              </div>

              {/* Phone (Optional) */}
              <div>
                <label className="block text-sm font-medium text-neutral-700">Số điện thoại (tùy chọn)</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleInputChange}
                  placeholder="09xxxx"
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  disabled={submitState.isSubmitting}
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Chủ đề <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: Hỏi về giao hàng"
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  disabled={submitState.isSubmitting}
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Nội dung <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleInputChange}
                  placeholder="Chia sẻ chi tiết vấn đề hoặc câu hỏi của bạn..."
                  rows={5}
                  className="mt-2 w-full rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-neutral-900 outline-none transition focus:border-green-600 focus:ring-1 focus:ring-green-600"
                  disabled={submitState.isSubmitting}
                />
              </div>

              {/* Error Message */}
              {submitState.error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {submitState.error}
                </div>
              )}

              {/* Success Message */}
              {submitState.success && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                  {/* Display API success message if available */}
                  Cảm ơn bạn! Chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitState.isSubmitting}
                className="mt-6 w-full rounded-lg bg-green-600 px-6 py-3 text-lg font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState.isSubmitting ? 'Đang gửi...' : 'Gửi ngay'}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-green-900">Thông tin liên hệ</h2>

              {/* Phone */}
              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-600 text-white">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-600">Hotline</p>
                  <p className="mt-1 text-lg font-semibold text-green-900">{CONTACT_INFO.phone}</p>
                  <p className="text-sm text-green-700">Gọi ngay để được hỗ trợ</p>
                </div>
              </div>

              {/* Email */}
              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-600 text-white">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-600">Email</p>
                  <p className="mt-1 text-lg font-semibold text-green-900">{CONTACT_INFO.email}</p>
                  <p className="text-sm text-green-700">Chúng tôi trả lời trong 24h</p>
                </div>
              </div>

              {/* Address */}
              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-600 text-white">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-600">Địa chỉ</p>
                  <p className="mt-1 text-base font-semibold text-green-900">{CONTACT_INFO.address}</p>
                </div>
              </div>

              {/* Hours */}
              <div className="mt-6 flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-600 text-white">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-600">Giờ mở cửa</p>
                  <p className="mt-1 whitespace-pre-line text-sm font-semibold text-green-900">{CONTACT_INFO.hours}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Gọi cho chúng tôi
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center justify-center gap-2 rounded-lg border border-green-600 px-6 py-3 font-semibold text-green-600 transition hover:bg-green-50"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Gửi email
              </a>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="mt-16 rounded-2xl bg-neutral-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-neutral-900">Ghé thăm chúng tôi</h2>
          <p className="mt-2 text-neutral-600">Các bạn có thể đến văn phòng chính của chúng tôi để tìm hiểu thêm về các sản phẩm.</p>

          <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.4244889776206!2d106.66031412345678!3d10.757142599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752701a0fff8e3%3A0x123456789!2s12%20Nguyen%20Van%20Bao%2C%20Hanh%20Thong%2C%20Ho%20Chi%20Minh!5e0!3m2!1sen!2svn!4v1234567890"
              width="100%"
              height="400"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0"
            />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-600 transition hover:bg-blue-100"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              Chỉ đường
            </a>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="flex items-center justify-center gap-2 rounded-lg bg-green-50 px-4 py-3 font-medium text-green-600 transition hover:bg-green-100"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Gọi
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center justify-center gap-2 rounded-lg bg-orange-50 px-4 py-3 font-medium text-orange-600 transition hover:bg-orange-100"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email
            </a>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
