"use client";

import { useRef } from "react";
import type { CategorySection } from "../../lib/bestsellerData";
import ProductCard from "../ProductCard/ProductCard";

export default function CategoryCarousel({
  category,
  seeMoreHref,
  sectionLabel = "Bestsellers",
}: {
  category: CategorySection;
  seeMoreHref: string;
  sectionLabel?: "Bestsellers" | "Hot New Releases";
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    scrollRef.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  return (
    <section className="mb-10">
      <div className="flex items-baseline justify-between border-b border-gray-200 pb-2">
        <div className="flex items-baseline gap-3">
          <h2 className="text-xl font-bold text-gray-900">
            {sectionLabel} in {category.title}
          </h2>
          <a href={seeMoreHref} className="text-sm text-[#007185] hover:underline">
            See More
          </a>
        </div>
        {category.pageInfo && (
          <span className="text-xs text-gray-500">{category.pageInfo}</span>
        )}
      </div>

      <div className="relative mt-4">
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scroll(-1)}
          className="absolute -left-3 top-1/3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white shadow hover:bg-gray-50"
        >
          ‹
        </button>

        <div
          ref={scrollRef}
          className="grid grid-cols-5 gap-6 overflow-x-auto scroll-smooth"
        >
          {category.products.map((product) => (
            <ProductCard key={product.rank} product={product} />
          ))}
        </div>

        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scroll(1)}
          className="absolute -right-3 top-1/3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white shadow hover:bg-gray-50"
        >
          ›
        </button>
      </div>
    </section>
  );
}