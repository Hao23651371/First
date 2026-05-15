/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse, NextRequest } from 'next/server';
import db from '@/lib/db';
import { getAuthenticatedUserFromRequest } from '@/lib/auth';

function orderCodeExpression() {
  return `COALESCE(orderCode, CONCAT('ORD', RIGHT(REPLICATE('0', 6) + CAST(orderId AS VARCHAR(6)), 6)))`;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    const orders = await db.query<any[]>(
      `
      SELECT
        orderId AS orderIdNumeric,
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
      [id, id]
    );

    if (!orders || orders.length === 0) {
      return NextResponse.json({ data: null }, { status: 404 });
    }

    const order = orders[0];

    if (
      currentUser.role !== 'admin' &&
      String(order.userId) !== String(currentUser.id)
    ) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const numericOrderId = Number(order.orderIdNumeric ?? order.id);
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
      [numericOrderId]
    );

    order.items = items;
    return NextResponse.json({ data: order });
  } catch (error) {
    console.error('Error fetching order:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const currentUser = await getAuthenticatedUserFromRequest(req);

    if (!currentUser) {
      return NextResponse.json({ message: 'Chua dang nhap' }, { status: 401 });
    }

    if (currentUser.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const raw = await req.text();
    let body: any = {};
    try {
      body = raw ? JSON.parse(raw) : {};
    } catch (e) {
      console.error('Invalid JSON in PATCH body:', raw, e);
      return NextResponse.json(
        { message: 'Invalid JSON body' },
        { status: 400 }
      );
    }
    const { orderStatus, paymentStatus, note } = body;

    // Build update query dynamically based on provided fields
    const updates: string[] = [];
    const values: any[] = [];

    if (orderStatus !== undefined) {
      updates.push('orderStatus = ?');
      values.push(orderStatus);
    }

    if (paymentStatus !== undefined) {
      updates.push('paymentStatus = ?');
      values.push(paymentStatus);
    }

    if (note !== undefined) {
      updates.push('note = ?');
      values.push(note);
    }

    if (updates.length === 0) {
      return NextResponse.json(
        { message: 'No fields to update' },
        { status: 400 }
      );
    }

    // Support updating by order code (e.g., 'ORD000002') or numeric orderId
    const updateQuery = `UPDATE orders SET ${updates.join(
      ', '
    )} WHERE ${orderCodeExpression()} = ? OR CAST(orderId AS VARCHAR(50)) = ?`;
    // bind values for fields, then id twice for the WHERE placeholders
    const execValues = [...values, id, id];

    await db.query(updateQuery, execValues);

    // Fetch updated order
    const orders = await db.query<any[]>(
      `
      SELECT
        orderId AS orderIdNumeric,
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
      [id, id]
    );

    if (!orders || orders.length === 0) {
      return NextResponse.json({ data: null }, { status: 404 });
    }

    const order = orders[0];

    const numericOrderId = Number(order.orderIdNumeric ?? order.id);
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
      [numericOrderId]
    );

    order.items = items;
    return NextResponse.json({ data: order });
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
