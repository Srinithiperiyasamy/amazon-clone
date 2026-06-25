import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(  
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  try {
    const [rows] = await db.execute(
      `
      SELECT
        p.*,
        c.id AS category_id,
        c.name AS category_name,
        c.slug AS category_slug
      FROM product p
      LEFT JOIN category c
        ON p.categoryId = c.id
      WHERE p.slug = ?
      `,
      [slug],
    );

    const row = { ...((rows as Array<Record<string, unknown>>)[0] ?? {}) };

    if (!row.id) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({
      ...row,
      category: row.category_id
        ? {
            id: row.category_id,
            name: row.category_name,
            slug: row.category_slug,
          }
        : null,
    });
  } catch (error) {
    console.error("GET /api/product/[slug] ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}
