import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  // Get category
  const [categoryRows] = await db.execute(
    `
    SELECT *
    FROM category
    WHERE slug = ?
    `,
    [slug]
  );

  const category = { ...((categoryRows as Array<Record<string, unknown>>)[0] ?? {}) };

  if (!category.id) {
    return NextResponse.json(
      { error: "Category not found" },
      { status: 404 }
    );
  }

  // Get products belonging to this category
  const [productRows] = await db.execute(
    `
    SELECT *
    FROM product
    WHERE categoryId = ?
    ORDER BY id ASC
    `,
    [String(category.id)]
  );

  return NextResponse.json({
    ...category,
    product: (productRows as Array<Record<string, unknown>>).map((product) => ({ ...product })),
  });
}
