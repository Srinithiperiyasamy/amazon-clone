"use client";

import { DealProduct } from "../data/dealsData";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  emptyMessage,
  onShopBrand,
}: {
  products: DealProduct[];
  emptyMessage?: string;
  onShopBrand: (brand: string) => void;
}) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-start gap-1 py-16">
        <p className="text-base font-medium text-[#0F1111]">
          {emptyMessage ?? "No deals match these filters yet."}
        </p>
        <p className="text-sm text-[#565959]">
          Try clearing a filter or check another category from the tabs above.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onShopBrand={onShopBrand} />
      ))}
    </div>
  );
}