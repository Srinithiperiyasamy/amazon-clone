import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // Order
  const [orderRows] = await db.execute(
    `SELECT * FROM customerOrder WHERE id = ?`,
    [id]
  );

  const order = (orderRows as any[])[0];

  if (!order) {
    return NextResponse.json(
      { error: "Order not found" },
      { status: 404 }
    );
  }

  // Address
  const [addressRows] = await db.execute(
    `SELECT * FROM address WHERE id = ?`,
    [order.addressId]
  );

  // Order Items
  const [itemRows] = await db.execute(
    `SELECT * FROM orderItem WHERE orderId = ?`,
    [id]
  );

  return NextResponse.json({
    ...order,
    address: (addressRows as any[])[0] || null,
    items: itemRows,
  });
}