import { prisma } from '@/lib/prisma';

export async function getHomepageData() {
  const [categories, products] = await Promise.all([
    prisma.category.findMany({ orderBy: { id: 'asc' } }),
    prisma.product.findMany({ orderBy: { id: 'asc' } }),
  ]);

  // Group categories into panels (4 per panel)
  const panelMap: Record<string, typeof categories> = {};
  for (const cat of categories) {
    if (!panelMap[cat.panel]) panelMap[cat.panel] = [];
    panelMap[cat.panel].push(cat);
  }

  // Group products by panel
  const productMap: Record<string, typeof products> = {};
  for (const p of products) {
    if (!productMap[p.panel]) productMap[p.panel] = [];
    productMap[p.panel].push(p);
  }

  return { panelMap, productMap };
}
