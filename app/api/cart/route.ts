import { NextRequest, NextResponse } from 'next/server';
import { db } from "@/lib/db";
import { verifyToken } from '@/lib/auth';

function getUserPayload(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function GET(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
   const [rows] = await db.execute(
  `
  SELECT
    c.id,
    c.userId,
    c.productId,
    c.quantity,
    c.createdAt,
    c.updatedAt,
    p.id AS product_id,
    p.label AS product_label,
    p.slug AS product_slug,
    p.image AS product_image,
    p.price AS product_price,
    p.mrp AS product_mrp,
    p.panel AS product_panel,
    p.sublabel AS product_sublabel
  FROM cartItem c
  JOIN product p ON c.productId = p.id
  WHERE c.userId = ?
  ORDER BY c.createdAt ASC
  `,
  [user.userId]
);
    const cartItems = (rows as any[]).map((row) => ({
      id: row.id,
      userId: row.userId,
      productId: row.productId,
      quantity: row.quantity,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      product: {
        id: row.product_id,
        label: row.product_label,
        slug: row.product_slug,
        image: row.product_image,
        price: row.product_price,
        mrp: row.product_mrp,
        panel: row.product_panel,
        sublabel: row.product_sublabel,
      },
    }));

    return NextResponse.json(cartItems);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cart items' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { productId, quantity = 1 } = body;

    if (!productId) {
      return NextResponse.json(
        { error: "productId is required" },
        { status: 400 }
      );
    }

    const [users] = await db.execute(
      `SELECT id FROM user WHERE id = ?`,
      [user.userId]
    );

    const dbUser = (users as any[])[0];

    if (!dbUser) {
      const response = NextResponse.json(
        { error: "Session invalid" },
        { status: 401 }
      );

      response.cookies.delete("session");
      return response;
    }

    const [existingRows] = await db.execute(
      `
      SELECT *
      FROM cartItem
      WHERE userId = ? AND productId = ?
      `,
      [user.userId, productId]
    );

    const existing = (existingRows as any[])[0];

    if (existing) {
      await db.execute(
        `
        UPDATE cartItem
        SET quantity = quantity + ?, updatedAt = NOW()
        WHERE id = ?
        `,
        [quantity, existing.id]
      );

      return cartItemResponse(existing.id, user.userId);
    }

    const id = crypto.randomUUID();

    await db.execute(
      `
      INSERT INTO cartItem
      (id, userId, productId, quantity)
      VALUES (?, ?, ?, ?)
      `,
      [id, user.userId, productId, quantity]
    );

    return cartItemResponse(id, user.userId);
  } catch (error) {
    console.error("POST /api/cart ERROR:", error);

    return NextResponse.json(
      { error: "Failed to add to cart" },
      { status: 500 }
    );
  }
}

async function cartItemResponse(id: string, userId: string) {
  const [rows] = await db.execute(
    `
    SELECT
      c.id,
      c.userId,
      c.productId,
      c.quantity,
      c.createdAt,
      c.updatedAt,
      p.id AS product_id,
      p.label AS product_label,
      p.slug AS product_slug,
      p.image AS product_image,
      p.price AS product_price,
      p.mrp AS product_mrp
    FROM cartItem c
    JOIN product p ON c.productId = p.id
    WHERE c.id = ? AND c.userId = ?
    LIMIT 1
    `,
    [id, userId],
  );
  const row = (rows as any[])[0];
  return NextResponse.json({
    id: row.id,
    userId: row.userId,
    productId: row.productId,
    quantity: row.quantity,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    product: {
      id: row.product_id,
      label: row.product_label,
      slug: row.product_slug,
      image: row.product_image,
      price: row.product_price,
      mrp: row.product_mrp,
    },
  });
}

export async function PUT(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { id, quantity } = await req.json();
    const safeQuantity = Math.max(1, Math.min(Number(quantity) || 1, 99));

    const [result] = await db.execute(
      'UPDATE cartItem SET quantity = ?, updatedAt = NOW() WHERE id = ? AND userId = ?',
      [safeQuantity, id, user.userId],
    );

    if ((result as any).affectedRows === 0) {
      return NextResponse.json({ error: 'Cart item not found' }, { status: 404 });
    }

    return cartItemResponse(id, user.userId);
  } catch (error) {
    console.error("PUT /api/cart ERROR:", error);
    return NextResponse.json({ error: "Failed to update cart item" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const id = req.nextUrl.searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'id is required' }, { status: 400 });

    await db.execute('DELETE FROM cartItem WHERE id = ? AND userId = ?', [id, user.userId]);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/cart ERROR:", error);
    return NextResponse.json({ error: "Failed to remove cart item" }, { status: 500 });
  }
}
