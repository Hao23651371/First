import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

// DELETE: Xóa sản phẩm (soft delete - ẩn sản phẩm)
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const productId = params.id;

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
          activeOrders: activeOrderCount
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
        status: 'inactive'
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
  { params }: { params: { id: string } }
) {
  try {
    const productId = params.id;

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

    return NextResponse.json(
      { product: result[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Lỗi khi lấy thông tin sản phẩm' },
      { status: 500 }
    );
  }
}
