"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  TABS,
  TOP_NAV,
  DEFAULT_TAB,
  getFilterConfig,
  getProductsForTab,
} from "./data/dealsData";
import CategoryTabs from "./components/CategoryTabs";
import TopDealsNav from "./components/TopDealsNav";
import FilterSidebar, { FilterState } from "./components/FilterSidebar";
import ProductGrid from "./components/ProductGrid";

const ALL_TAB_DEFS = [...TOP_NAV, ...TABS];

function tabIdFromBubbleId(bubbleId: string | null): string {
  if (!bubbleId) return DEFAULT_TAB;
  const id = bubbleId.replace("deals-collection-", "");
  return ALL_TAB_DEFS.some((t) => t.id === id) ? id : DEFAULT_TAB;
}

function defaultFiltersFor(tabId: string): FilterState {
  const config = getFilterConfig(tabId);
  return {
    department: config.departments[0] ?? "All",
    brands: [],
    minRating: null,
    priceRange: [config.priceMin, config.priceMax],
    discountRange: [0, 100],
    primeOnly: false,
  };
}

export default function DealsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialTab = tabIdFromBubbleId(searchParams.get("bubble-id"));
  const [activeTab, setActiveTab] = useState(initialTab);
  const [filters, setFilters] = useState<FilterState>(() => defaultFiltersFor(initialTab));

  // Keep state in sync if the URL changes (back/forward navigation)
  useEffect(() => {
    const tabFromUrl = tabIdFromBubbleId(searchParams.get("bubble-id"));
    if (tabFromUrl !== activeTab) {
      setActiveTab(tabFromUrl);
      setFilters(defaultFiltersFor(tabFromUrl));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const selectTab = useCallback(
    (tabId: string) => {
      setActiveTab(tabId);
      setFilters(defaultFiltersFor(tabId));
      router.push(`/deals?ref_=nav_cs_gb&bubble-id=deals-collection-${tabId}`, { scroll: false });
    },
    [router]
  );

  const handleShopBrand = useCallback(
    (brand: string) => {
      setFilters((prev) => ({ ...prev, brands: [brand] }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    []
  );

  const config = useMemo(() => getFilterConfig(activeTab), [activeTab]);

  const activeLabel = useMemo(
    () => ALL_TAB_DEFS.find((t) => t.id === activeTab)?.label ?? "For you",
    [activeTab]
  );

  const isDefaultView = activeTab === "for-you" || activeTab === "all-deals" || activeTab === "todays-deals";

  const baseProducts = useMemo(() => getProductsForTab(activeTab), [activeTab]);

  const filteredProducts = useMemo(() => {
    return baseProducts.filter((p) => {
      if (filters.department !== "All" && p.department !== filters.department) return false;
      if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) return false;
      if (filters.minRating !== null && (p.rating ?? 0) < filters.minRating) return false;
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false;
      if (p.discountPercent < filters.discountRange[0] || p.discountPercent > filters.discountRange[1])
        return false;
      return true;
    });
  }, [baseProducts, filters]);

  const emptyMessage = activeTab === "watched-deals" ? "You haven't watched any deals yet." : undefined;

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6">
      <TopDealsNav
        items={TOP_NAV}
        activeId={TOP_NAV.some((t) => t.id === activeTab) ? activeTab : ""}
        onSelect={selectTab}
      />
      <CategoryTabs tabs={TABS} activeTab={activeTab} onSelect={selectTab} />

      <div className="mt-5 flex flex-col gap-6 lg:flex-row">
        <FilterSidebar
          activeTabLabel={activeLabel}
          isDefaultTab={isDefaultView}
          config={config}
          filters={filters}
          onChange={setFilters}
          onClear={() => selectTab(DEFAULT_TAB)}
        />

        <div className="flex-1">
          <ProductGrid
            products={filteredProducts}
            emptyMessage={emptyMessage}
            onShopBrand={handleShopBrand}
          />
        </div>
      </div>
    </div>
  );
}