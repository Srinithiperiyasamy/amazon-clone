

import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

type AddressInput = {
  fullName?: string;
  mobile?: string;
  pincode?: string;
  line1?: string;
  area?: string;
  landmark?: string;
  city?: string;
  state?: string;
  country?: string;
  isDefault?: boolean;
};

function getUserPayload(req: NextRequest) {
  const token = req.cookies.get("session")?.value;
  return token ? verifyToken(token) : null;
}

function validateAddress(address: AddressInput) {
  const required = ["fullName", "mobile", "pincode", "line1", "area", "city", "state"] as const;
  return required.every((field) => typeof address[field] === "string" && address[field]!.trim().length > 0);
}

export async function POST(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const productId = typeof body.productId === "string" ? body.productId : "";
    const quantity = Math.min(Math.max(Number(body.quantity) || 1, 1), 5);
    const addressInput = (body.address ?? {}) as AddressInput;
    const addressId = typeof body.addressId === "string" ? body.addressId : "";
    const paymentMethod = body.paymentMethod || "Cash on Delivery/Pay on Delivery";

    if (!productId) {
      return NextResponse.json({ error: "Product is required" }, { status: 400 });
    }

    if (!addressId && !validateAddress(addressInput)) {
      return NextResponse.json({ error: "Please complete the delivery address" }, { status: 400 });
    }

    const [productRows] = await db.execute("SELECT * FROM product WHERE id = ? LIMIT 1", [productId]);
    const product = (productRows as any[])[0];
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const itemPrice = product.price ?? 0;
    const itemsTotal = itemPrice * quantity;
    const deliveryFee = 0;
    const marketplaceFee = 5;
    const total = itemsTotal + deliveryFee + marketplaceFee;

    let selectedAddressId = addressId;

    if (selectedAddressId) {
      const [addressRows] = await db.execute(
        "SELECT id FROM address WHERE id = ? AND userId = ? LIMIT 1",
        [selectedAddressId, user.userId],
      );
      const existingAddress = (addressRows as any[])[0];

      if (!existingAddress) {
        return NextResponse.json({ error: "Delivery address not found" }, { status: 404 });
      }
    } else {
      selectedAddressId = crypto.randomUUID();
      await db.execute(
        `
        INSERT INTO address
          (id, userId, fullName, mobile, pincode, line1, area, landmark, city, state, country, isDefault)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          selectedAddressId,
          user.userId,
          addressInput.fullName!.trim(),
          addressInput.mobile!.trim(),
          addressInput.pincode!.trim(),
          addressInput.line1!.trim(),
          addressInput.area!.trim(),
          addressInput.landmark?.trim() || null,
          addressInput.city!.trim(),
          addressInput.state!.trim(),
          addressInput.country?.trim() || "India",
          Boolean(addressInput.isDefault),
        ],
      );
    }

    const connection = await db.getConnection();
    let order;

    try {
      await connection.beginTransaction();

      const orderId = crypto.randomUUID();
      await connection.execute(
        `
        INSERT INTO customerOrder
          (id, userId, addressId, paymentMethod, itemsTotal, deliveryFee, marketplaceFee, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [orderId, user.userId, selectedAddressId, paymentMethod, itemsTotal, deliveryFee, marketplaceFee, total],
      );

      await connection.execute(
        `
        INSERT INTO orderItem (id, orderId, productId, quantity, price, label, image, slug)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [crypto.randomUUID(), orderId, product.id, quantity, itemPrice, product.label, product.image, product.slug],
      );

      await connection.commit();

      const [createdOrderRows] = await db.execute("SELECT * FROM customerOrder WHERE id = ? LIMIT 1", [orderId]);
      const [addressRows] = await db.execute("SELECT * FROM address WHERE id = ? LIMIT 1", [selectedAddressId]);
      const [itemRows] = await db.execute("SELECT * FROM orderItem WHERE orderId = ? ORDER BY id ASC", [orderId]);
      order = {
        ...(createdOrderRows as any[])[0],
        address: (addressRows as any[])[0],
        items: itemRows,
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("POST /api/orders/buy-now ERROR:", error);
    return NextResponse.json({ error: "Failed to place order" }, { status: 500 });
  }
}
