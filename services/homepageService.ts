import { db } from '@/lib/db';

export async function getHomepageData() {
  const [categories, products] = await Promise.all([
    db.execute('SELECT * FROM category ORDER BY id ASC'),
    db.execute('SELECT * FROM product ORDER BY id ASC'),
  ]);

  const categoryRows = categories[0] as any[];
  const productRows = products[0] as any[];

  // Group categories into panels (4 per panel)
  const panelMap: Record<string, typeof categoryRows> = {};
  for (const cat of categoryRows) {
    if (!panelMap[cat.panel]) panelMap[cat.panel] = [];
    panelMap[cat.panel].push(cat);
  }

  // Group products by panel
  const productMap: Record<string, typeof productRows> = {};
  for (const p of productRows) {
    if (!productMap[p.panel]) productMap[p.panel] = [];
    productMap[p.panel].push(p);
  }

  return { panelMap, productMap };
}
