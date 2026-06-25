import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [categories] = await db.execute("SELECT * FROM category ORDER BY id ASC");
    return NextResponse.json((categories as Array<Record<string, unknown>>).map((category) => ({ ...category })));
  } catch (error) {
    console.error("GET /api/categories ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch categories" }, { status: 500 });
  }
}
