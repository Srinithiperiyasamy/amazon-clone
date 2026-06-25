import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

function getUserPayload(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  return token ? verifyToken(token) : null;
}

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

function validateAddress(address: AddressInput) {
  const required = ['fullName', 'mobile', 'pincode', 'line1', 'area', 'city', 'state'] as const;
  return required.every((field) => typeof address[field] === 'string' && address[field]!.trim().length > 0);
}

export async function GET(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const [orderRows] = await db.execute(
      'SELECT * FROM customerOrder WHERE userId = ? ORDER BY createdAt DESC',
      [user.userId],
    );

    const orders = await Promise.all(
      (orderRows as any[]).map(async (order) => {
        const [addressRows] = await db.execute('SELECT * FROM address WHERE id = ? LIMIT 1', [order.addressId]);
        const [itemRows] = await db.execute('SELECT * FROM orderItem WHERE orderId = ? ORDER BY id ASC', [order.id]);

        return {
          ...order,
          address: (addressRows as any[])[0] ?? null,
          items: itemRows,
        };
      }),
    );

    return NextResponse.json(orders);
  } catch (error) {
    console.error('GET /api/orders ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const body = await req.json();
    const addressInput = (body.address ?? {}) as AddressInput;
    const paymentMethod = body.paymentMethod || 'Cash on Delivery/Pay on Delivery';

    if (!validateAddress(addressInput)) {
      return NextResponse.json({ error: 'Please complete the delivery address' }, { status: 400 });
    }

    const [cartRows] = await db.execute(
      `
      SELECT
        c.*,
        p.id AS product_id,
        p.label AS product_label,
        p.slug AS product_slug,
        p.image AS product_image,
        p.price AS product_price
      FROM cartItem c
      JOIN product p ON c.productId = p.id
      WHERE c.userId = ?
      ORDER BY c.createdAt ASC
      `,
      [user.userId],
    );
    const cartItems = cartRows as any[];

    if (cartItems.length === 0) {
      return NextResponse.json({ error: 'Your basket is empty' }, { status: 400 });
    }

    const itemsTotal = cartItems.reduce((sum, item) => {
      return sum + (item.product_price ?? 0) * item.quantity;
    }, 0);
    const deliveryFee = 0;
    const marketplaceFee = 5;
    const total = itemsTotal + deliveryFee + marketplaceFee;

    const connection = await db.getConnection();
    let order;

    try {
      await connection.beginTransaction();

      const addressId = crypto.randomUUID();
      await connection.execute(
        `
        INSERT INTO address
          (id, userId, fullName, mobile, pincode, line1, area, landmark, city, state, country, isDefault)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
          addressId,
          user.userId,
          addressInput.fullName!.trim(),
          addressInput.mobile!.trim(),
          addressInput.pincode!.trim(),
          addressInput.line1!.trim(),
          addressInput.area!.trim(),
          addressInput.landmark?.trim() || null,
          addressInput.city!.trim(),
          addressInput.state!.trim(),
          addressInput.country?.trim() || 'India',
          Boolean(addressInput.isDefault),
        ],
      );

      const orderId = crypto.randomUUID();
      await connection.execute(
        `
        INSERT INTO customerOrder
          (id, userId, addressId, paymentMethod, itemsTotal, deliveryFee, marketplaceFee, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [orderId, user.userId, addressId, paymentMethod, itemsTotal, deliveryFee, marketplaceFee, total],
      );

      for (const item of cartItems) {
        await connection.execute(
          `
          INSERT INTO orderItem (id, orderId, productId, quantity, price, label, image, slug)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `,
          [
            crypto.randomUUID(),
            orderId,
            item.productId,
            item.quantity,
            item.product_price ?? 0,
            item.product_label,
            item.product_image,
            item.product_slug,
          ],
        );
      }

      await connection.execute('DELETE FROM cartItem WHERE userId = ?', [user.userId]);
      await connection.commit();

      const [createdOrderRows] = await db.execute('SELECT * FROM customerOrder WHERE id = ? LIMIT 1', [orderId]);
      const [addressRows] = await db.execute('SELECT * FROM address WHERE id = ? LIMIT 1', [addressId]);
      const [itemRows] = await db.execute('SELECT * FROM orderItem WHERE orderId = ? ORDER BY id ASC', [orderId]);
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
    console.error('POST /api/orders ERROR:', error);
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 });
  }
}
