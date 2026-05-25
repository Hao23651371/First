import { NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';
import { connectDB } from '@/lib/mongodb';
import { UserModel } from '@/lib/models/User';
import { OrderModel } from '@/lib/models/Order';

export async function GET(request: Request) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(request);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    await connectDB();

    const users = await UserModel.find({
      role: 'customer',
      isActive: true,
    }).lean();
    const customerIds = users.map((u) => u.id);
    const orders = await OrderModel.find({
      customerId: { $in: customerIds },
    }).lean();

    const rows = users
      .map((user) => {
        const userOrders = orders.filter((o) => o.customerId === user.id);
        const latestOrder = [...userOrders].sort(
          (a, b) =>
            new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
        )[0];

        return {
          id: user.id,
          fullName: user.fullName,
          name: user.fullName,
          email: user.email,
          phone: user.phone,
          address: user.address,
          createdAt: user.createdAt,
          orderCount: userOrders.length,
          totalSpent: userOrders.reduce(
            (sum, order) => sum + Number(order.totalAmount ?? 0),
            0
          ),
          latestOrderCode: latestOrder?.orderCode ?? null,
          latestOrderDate: latestOrder
            ? latestOrder.orderDate instanceof Date
              ? latestOrder.orderDate.toISOString()
              : String(latestOrder.orderDate)
            : null,
          latestOrderStatus: latestOrder?.orderStatus ?? null,
        };
      })
      .sort((a, b) => {
        const aNumber = Number(String(a.id ?? '').replace(/^U/, '')) || 0;
        const bNumber = Number(String(b.id ?? '').replace(/^U/, '')) || 0;
        return aNumber - bNumber;
      });

    return NextResponse.json({ data: rows });
  } catch (error) {
    console.error('Error fetching admin customers:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const currentUser = await getAuthenticatedUserFromRequest(request);

    if (!currentUser) {
      return NextResponse.json({ error: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const fullName = String(body?.fullName ?? '').trim();
    const email = String(body?.email ?? '').trim();
    const phone = String(body?.phone ?? '').trim();
    const address = String(body?.address ?? '').trim();
    const password = String(body?.password ?? '').trim();

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Vui lòng nhập tên, email và số điện thoại.' },
        { status: 400 }
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: 'Email không hợp lệ.' },
        { status: 400 }
      );
    }

    if (!/^0\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.' },
        { status: 400 }
      );
    }

    if (!password) {
      return NextResponse.json(
        { error: 'Vui lòng nhập mật khẩu.' },
        { status: 400 }
      );
    }

    if (/\s/.test(password)) {
      return NextResponse.json(
        { error: 'Mật khẩu không được chứa khoảng trắng.' },
        { status: 400 }
      );
    }

    if (!/^[A-Za-z0-9]+$/.test(password)) {
      return NextResponse.json(
        { error: 'Mật khẩu không được có ký tự đặc biệt.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Mật khẩu phải có ít nhất 6 ký tự.' },
        { status: 400 }
      );
    }

    await connectDB();

    const existingEmail = await UserModel.findOne({
      email: email.toLowerCase(),
    }).lean();
    if (existingEmail) {
      return NextResponse.json(
        { error: 'Email khách hàng đã tồn tại.' },
        { status: 400 }
      );
    }

    const customerUsers = await UserModel.find({ id: /^U\d+$/ }).lean();
    const nextNumber =
      customerUsers.reduce((max, user) => {
        const match = user.id.match(/^U(\d+)$/);
        const number = match ? Number(match[1]) : 0;
        return Math.max(max, number);
      }, 0) + 1;

    const now = new Date().toISOString();
    const newUser = {
      id: `U${String(nextNumber).padStart(3, '0')}`,
      email,
      password,
      fullName,
      phone,
      address: address || null,
      city: null,
      district: null,
      ward: null,
      role: 'customer' as const,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };

    await UserModel.create(newUser);

    return NextResponse.json(
      { message: 'Thêm khách hàng thành công', user: newUser },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating admin customer:', error);
    return NextResponse.json(
      { error: 'Lỗi khi thêm khách hàng' },
      { status: 500 }
    );
  }
}
