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

export async function GET(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const [addresses] = await db.execute(
  `
  SELECT *
  FROM address
  WHERE userId = ?
  ORDER BY isDefault DESC, createdAt DESC
  `,
  [user.userId]
);

    return NextResponse.json(addresses);
  } catch (error) {
    console.error("GET /api/addresses ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch addresses" }, { status: 500 });
  }
}

 export async function POST(req: NextRequest) {
  const user = getUserPayload(req);
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as AddressInput;

    if (!validateAddress(body)) {
      return NextResponse.json(
        { error: "Please complete the delivery address" },
        { status: 400 }
      );
    }

    if (body.isDefault) {
      await db.execute(
        `UPDATE address SET isDefault = false WHERE userId = ?`,
        [user.userId]
      );
    }

    const id = crypto.randomUUID();

    await db.execute(
      `
      INSERT INTO address (
        id,
        userId,
        fullName,
        mobile,
        pincode,
        line1,
        area,
        landmark,
        city,
        state,
        country,
        isDefault
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        id,
        user.userId,
        body.fullName!.trim(),
        body.mobile!.trim(),
        body.pincode!.trim(),
        body.line1!.trim(),
        body.area!.trim(),
        body.landmark?.trim() || null,
        body.city!.trim(),
        body.state!.trim(),
        body.country?.trim() || "India",
        body.isDefault ? 1 : 0,
      ]
    );

    const address = {
      id,
      userId: user.userId,
      fullName: body.fullName!.trim(),
      mobile: body.mobile!.trim(),
      pincode: body.pincode!.trim(),
      line1: body.line1!.trim(),
      area: body.area!.trim(),
      landmark: body.landmark?.trim() || null,
      city: body.city!.trim(),
      state: body.state!.trim(),
      country: body.country?.trim() || "India",
      isDefault: body.isDefault ? 1 : 0,
    };

    return NextResponse.json(address, { status: 201 });
  } catch (error) {
    console.error("POST /api/addresses ERROR:", error);
    return NextResponse.json(
      { error: "Failed to save address" },
      { status: 500 }
    );
  }
}