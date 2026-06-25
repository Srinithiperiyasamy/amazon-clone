import { db } from "@/lib/db";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const limitParam = Number(req.nextUrl.searchParams.get("limit") || 100);
    const limit = Math.max(1, Math.min(limitParam, 500));
    const [products] = await db.query("SELECT * FROM product ORDER BY id ASC LIMIT ?", [limit]);

    return NextResponse.json((products as Array<Record<string, unknown>>).map((product) => ({ ...product })));
  } catch (error) {
    console.error("GET /api/products ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
