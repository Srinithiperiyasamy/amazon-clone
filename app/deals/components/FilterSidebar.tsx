"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { CategoryFilterConfig } from "../data/dealsData";
import { formatINR } from "../utils";
import DualRangeSlider from "./DualRangeSlider";

export interface FilterState {
  department: string;
  brands: string[];
  minRating: number | null;
  priceRange: [number, number];
  discountRange: [number, number];
  primeOnly: boolean;
}

export default function FilterSidebar({
  activeTabLabel,
  isDefaultTab,
  config,
  filters,
  onChange,
  onClear,
}: {
  activeTabLabel: string;
  isDefaultTab: boolean;
  config: CategoryFilterConfig;
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onClear: () => void;
}) {
  const [showAllDepartments, setShowAllDepartments] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);

  const departmentsToShow = showAllDepartments ? config.departments : config.departments.slice(0, 5);
  const brandsToShow = showAllBrands ? config.brands : config.brands.slice(0, 5);

  const toggleBrand = (brand: string) => {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ ...filters, brands: next });
  };

  return (
    <aside className="w-full shrink-0 text-[14px] text-[#0F1111] lg:w-[220px]">
      {!isDefaultTab && (
        <div className="mb-4">
          <p className="mb-1 text-[12px] font-bold text-[#565959]">Filtered by</p>
          <div className="flex items-center gap-2 rounded-full border border-[#0F1111] px-3 py-1 text-[13px]">
            {activeTabLabel}
            <button type="button" onClick={onClear} aria-label="Clear filter">
              <X size={14} />
            </button>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="mt-2 block text-[13px] text-[#007185] hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}

      <div className="mb-5">
        <h3 className="mb-2 font-bold">Department</h3>
        <div className="flex flex-col gap-1.5">
          {departmentsToShow.map((dep) => (
            <label key={dep} className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="department"
                checked={filters.department === dep}
                onChange={() => onChange({ ...filters, department: dep })}
                className="h-4 w-4 accent-[#007185]"
              />
              <span>{dep}</span>
            </label>
          ))}
        </div>
        {config.departments.length > 5 && (
          <button
            type="button"
            onClick={() => setShowAllDepartments((s) => !s)}
            className="mt-1 text-[13px] text-[#007185] hover:underline"
          >
            {showAllDepartments ? "Show less" : "See more"}
          </button>
        )}
      </div>

      <div className="mb-5">
        <h3 className="mb-2 font-bold">Brands</h3>
        <div className="flex flex-col gap-1.5">
          {brandsToShow.map((brand) => (
            <label key={brand} className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={filters.brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 accent-[#007185]"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
        {config.brands.length > 5 && (
          <button
            type="button"
            onClick={() => setShowAllBrands((s) => !s)}
            className="mt-1 text-[13px] text-[#007185] hover:underline"
          >
            {showAllBrands ? "Show less" : "See more"}
          </button>
        )}
      </div>

      <div className="mb-5">
        <h3 className="mb-2 font-bold">Customer Reviews</h3>
        <div className="flex flex-col gap-1.5">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="rating"
              checked={filters.minRating === null}
              onChange={() => onChange({ ...filters, minRating: null })}
              className="h-4 w-4 accent-[#007185]"
            />
            <span>All</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="rating"
              checked={filters.minRating === 4}
              onChange={() => onChange({ ...filters, minRating: 4 })}
              className="h-4 w-4 accent-[#007185]"
            />
            <span>★★★★☆ and up</span>
          </label>
        </div>
      </div>

      <div className="mb-5">
        <h3 className="mb-2 font-bold">Price</h3>
        <DualRangeSlider
          min={config.priceMin}
          max={config.priceMax}
          value={filters.priceRange}
          onChange={(range) => onChange({ ...filters, priceRange: range })}
          formatLabel={(n) => `₹${formatINR(n)}`}
        />
      </div>

      <div className="mb-5">
        <h3 className="mb-2 font-bold">Discount</h3>
        <DualRangeSlider
          min={0}
          max={100}
          value={filters.discountRange}
          onChange={(range) => onChange({ ...filters, discountRange: range })}
          formatLabel={(n) => `${n}%`}
        />
      </div>

      {config.showPrimeProgrammes && (
        <div className="mb-5">
          <h3 className="mb-2 font-bold">Prime Programmes</h3>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={filters.primeOnly}
              onChange={() => onChange({ ...filters, primeOnly: !filters.primeOnly })}
              className="h-4 w-4 accent-[#007185]"
            />
            <span>Prime Exclusive</span>
          </label>
        </div>
      )}
    </aside>
  );
}