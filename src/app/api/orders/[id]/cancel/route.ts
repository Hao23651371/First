/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

function orderCodeExpression() {
  return `COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6)))`;
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const currentUser = await getAuthenticatedUserFromRequest(req);
    let matchedValue: string | null = null;

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    // Use transaction to ensure consistency between order status update and stock restoration
    try {
      await db.transaction(async (txnQuery) => {
        // Get the order and verify it belongs to the user and is pending
        const rawId = String(id ?? '');
        const normalized = rawId
          .replace(/^ORD[-_]?/i, '')
          .replace(/[^0-9]/g, '');

        // Try the stored orderCode first, then legacy numeric id fallback.
        const tryMatches = [rawId, `ORD${normalized}`].filter(Boolean);
        let orders: any[] = [];
        for (const match of tryMatches) {
          orders = await txnQuery(
            `SELECT orderId, orderCode, customerId, orderStatus FROM orders WHERE orderCode = ? OR CAST(orderId AS VARCHAR(50)) = ?`,
            [match, normalized || match]
          );
          console.log(
            'Cancel lookup using match=',
            match,
            'found=',
            (orders || []).length
          );
          if (orders && orders.length > 0) {
            matchedValue = match;
            break;
          }
        }

        if (!orders || orders.length === 0) {
          throw new Error('Order not found');
        }

        const order = orders[0];

        // Normalize comparison to string to avoid type mismatch
        if (
          currentUser.role !== 'admin' &&
          String(order.customerId) !== String(currentUser.id)
        ) {
          throw new Error('Unauthorized: Order does not belong to this user');
        }

        if (order.orderStatus !== 'pending') {
          throw new Error(
            `Cannot cancel order with status: ${order.orderStatus}. Only pending orders can be cancelled.`
          );
        }

        // Get all order items to restore stock
        const orderItems = await txnQuery(
          `SELECT productId, quantity FROM order_items WHERE orderId = ?`,
          [order.orderId]
        );

        // Restore stock for each item
        for (const item of orderItems) {
          await txnQuery(
            `UPDATE products SET stock = stock + ? WHERE productId = ?`,
            [item.quantity, item.productId]
          );
        }

        // Update order status to cancelled
        await txnQuery(
          `UPDATE orders SET orderStatus = 'cancelled' WHERE orderId = ?`,
          [order.orderId]
        );
      });
    } catch (error: any) {
      console.error('Transaction error (cancel):', error);
      return NextResponse.json(
        { message: error.message || 'Failed to cancel order' },
        { status: 400 }
      );
    }

    // Fetch the updated order with items (outside transaction)
    const orders = await db.query<any[]>(
      `
      SELECT
          ${orderCodeExpression()} AS code,
        CAST(orderId AS VARCHAR(50)) AS id,
        customerId AS userId,
        orderDate AS createdAt,
        orderStatus AS status,
        totalAmount AS total,
        paymentMethod,
        paymentStatus,
        fullName,
        phone,
        address,
        note
      FROM orders
      WHERE ${orderCodeExpression()} = ? OR CAST(orderId AS VARCHAR(50)) = ?
      `,
      [
        id,
        String(id)
          .replace(/^ORD[-_]?/i, '')
          .replace(/[^0-9]/g, ''),
      ]
    );

    if (!orders || orders.length === 0) {
      console.warn('Order not found after cancel transaction for id=', id);
      return NextResponse.json(
        { message: 'Order not found after cancel' },
        { status: 404 }
      );
    }

    const order = orders[0];

    const items = await db.query<any[]>(
      `
      SELECT
        oi.orderItemId AS id,
        oi.orderId,
        oi.productId,
        oi.quantity,
        oi.unitPrice,
        oi.discount,
        oi.lineTotal,
        p.productName AS productName,
        p.imageUrl AS image
      FROM order_items oi
      LEFT JOIN products p ON p.productId = oi.productId
      WHERE oi.orderId = ?
      `,
      [order.id]
    );

    order.items = items;

    return NextResponse.json(
      { data: order, message: 'Order cancelled', matched: matchedValue },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error cancelling order:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
