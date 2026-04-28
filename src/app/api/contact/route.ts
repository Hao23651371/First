import { NextResponse } from 'next/server';

type ContactPayload = {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
};

export async function POST(request: Request) {
  try {
    const payload: ContactPayload = await request.json();

    // Validate required fields
    if (!payload.fullName || !payload.fullName.trim()) {
      return NextResponse.json(
        { error: 'Vui lòng nhập họ và tên.' },
        { status: 400 }
      );
    }

    if (!payload.email || !payload.email.trim()) {
      return NextResponse.json(
        { error: 'Vui lòng nhập email.' },
        { status: 400 }
      );
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(payload.email)) {
      return NextResponse.json(
        { error: 'Email không hợp lệ.' },
        { status: 400 }
      );
    }

    if (!payload.subject || !payload.subject.trim()) {
      return NextResponse.json(
        { error: 'Vui lòng nhập chủ đề.' },
        { status: 400 }
      );
    }

    if (!payload.message || !payload.message.trim()) {
      return NextResponse.json(
        { error: 'Vui lòng nhập nội dung tin nhắn.' },
        { status: 400 }
      );
    }

    // TODO: Integrate with email service (SendGrid, Resend, etc.)
    // TODO: Store in database if needed
    // For now, just log and return success
    console.log('Contact form submission:', {
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone || 'Not provided',
      subject: payload.subject,
      message: payload.message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Cảm ơn bạn! Chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}
