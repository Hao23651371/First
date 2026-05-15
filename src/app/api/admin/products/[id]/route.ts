/* eslint-disable @typescript-eslint/no-explicit-any */
import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

// PUT: Cập nhật thông tin sản phẩm
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: productId } = await params;
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ error: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await req.json();

    const {
      productName,
      description,
      price,
      stock,
      origin,
      weight,
      imageUrl,
      status,
      discountPercent,
    } = body;

    if (
      !productId ||
      !productName ||
      price === undefined ||
      stock === undefined
    ) {
      return NextResponse.json(
        { error: 'Thông tin sản phẩm không hợp lệ' },
        { status: 400 }
      );
    }

    // Kiểm tra sản phẩm tồn tại
    const existingProduct = await db.query<any[]>(
      `SELECT * FROM products WHERE productId = ?`,
      [productId]
    );

    if (existingProduct.length === 0) {
      return NextResponse.json(
        { error: 'Sản phẩm không tồn tại' },
        { status: 404 }
      );
    }

    // Update sản phẩm
    await db.query(
      `UPDATE products SET 
        productName = ?,
        description = ?,
        price = ?,
        stock = ?,
        origin = ?,
        weight = ?,
        imageUrl = ?,
        status = ?,
        discountPercent = ?,
        updatedAt = GETDATE()
      WHERE productId = ?`,
      [
        productName,
        description || null,
        price,
        stock,
        origin || null,
        weight || null,
        imageUrl || null,
        status || 'normal',
        discountPercent || 0,
        productId,
      ]
    );

    return NextResponse.json(
      {
        message: 'Cập nhật sản phẩm thành công',
        productId,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { error: 'Lỗi khi cập nhật sản phẩm' },
      { status: 500 }
    );
  }
}

// DELETE: Xóa sản phẩm (soft delete - ẩn sản phẩm)
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: productId } = await params;
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ error: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (!productId) {
      return NextResponse.json(
        { error: 'Mã sản phẩm không hợp lệ' },
        { status: 400 }
      );
    }

    // Kiểm tra sản phẩm có đơn hàng chưa hoàn thành không
    const orderItems = await db.query<any[]>(
      `SELECT COUNT(*) as count FROM order_items 
       WHERE productId = ? AND orderId IN (
         SELECT orderId FROM orders 
         WHERE orderStatus IN ('pending', 'confirmed', 'shipping')
       )`,
      [productId]
    );

    const activeOrderCount = orderItems[0]?.count || 0;

    if (activeOrderCount > 0) {
      return NextResponse.json(
        {
          error: `Không thể xóa! Sản phẩm này có ${activeOrderCount} đơn hàng đang xử lý. Vui lòng hoàn thành hoặc hủy các đơn hàng này trước.`,
          activeOrders: activeOrderCount,
        },
        { status: 400 }
      );
    }

    // Soft delete - Đánh dấu sản phẩm là không hoạt động (ẩn)
    await db.query(
      `UPDATE products SET isActive = 0, updatedAt = GETDATE() WHERE productId = ?`,
      [productId]
    );

    return NextResponse.json(
      {
        message: 'Sản phẩm đã được xóa thành công',
        productId,
        status: 'inactive',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Lỗi khi xóa sản phẩm' },
      { status: 500 }
    );
  }
}

// GET: Lấy thông tin sản phẩm
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: productId } = await params;
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ error: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const result = await db.query<any[]>(
      `SELECT * FROM products WHERE productId = ?`,
      [productId]
    );

    if (result.length === 0) {
      return NextResponse.json(
        { error: 'Sản phẩm không tồn tại' },
        { status: 404 }
      );
    }

    return NextResponse.json({ product: result[0] }, { status: 200 });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Lỗi khi lấy thông tin sản phẩm' },
      { status: 500 }
    );
  }
}
