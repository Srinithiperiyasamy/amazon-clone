"use client";

import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { DealProduct } from "../data/dealsData";
import { formatINR } from "../utils";
import CountdownBadge from "./CountdownBadge";

export default function ProductCard({
  product,
  onShopBrand,
}: {
  product: DealProduct;
  onShopBrand: (brand: string) => void;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <div className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#f7f7f7]">
        <a href={`#product-${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
        </a>
        <button
          type="button"
          aria-label={saved ? "Saved to list" : "Save to list"}
          onClick={() => setSaved((s) => !s)}
          className={`absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition-colors ${
            saved ? "bg-[#067D62] text-white" : "bg-[#FFD814] text-[#0F1111] hover:bg-[#F7CA00]"
          }`}
        >
          {saved ? <Check size={16} /> : <Plus size={16} />}
        </button>
      </div>

      <div className="mt-2 flex items-center gap-2">
        <span className="rounded-sm bg-[#CC0C39] px-1.5 py-0.5 text-[12px] font-bold text-white">
          {product.discountPercent}% off
        </span>
        {product.dealTag === "countdown" && product.endsInSeconds !== undefined ? (
          <CountdownBadge initialSeconds={product.endsInSeconds} />
        ) : (
          <span className="text-[11px] font-bold text-[#CC0C39]">Limited time deal</span>
        )}
      </div>

      <div className="mt-1">
        <span className="text-lg font-medium text-[#0F1111]">
          ₹{formatINR(product.price)}
          <span className="align-top text-[11px]">.00</span>
        </span>
      </div>
      <div className="text-[12px] text-[#565959]">
        M.R.P: <span className="line-through">₹{formatINR(product.mrp)}.00</span>
      </div>
      {product.couponText && (
        <div className="text-[12px] text-[#067D62]">{product.couponText}</div>
      )}

      <a
        href={`#product-${product.id}`}
        className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#0F1111] hover:text-[#C7511F] hover:underline"
      >
        {product.title}
      </a>

      {product.colors && product.colors.length > 0 && (
        <div className="mt-1 flex gap-1">
          {product.colors.slice(0, 5).map((c, i) => (
            <span
              key={i}
              className="h-4 w-4 rounded-full border border-[#d5d9d9]"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => onShopBrand(product.brand)}
        className="mt-1 text-left text-[12px] text-[#007185] hover:text-[#C7511F] hover:underline"
      >
        Shop {product.brand} deals
      </button>
    </div>
  );
}