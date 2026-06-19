"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TabDef } from "../data/dealsData";

export default function CategoryTabs({
  tabs,
  activeTab,
  onSelect,
}: {
  tabs: TabDef[];
  activeTab: string;
  onSelect: (tabId: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows);
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  const scrollBy = (amount: number) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: "smooth" });
  };

  // Keep the active pill in view when it's selected (e.g. via URL/back button)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const activeEl = el.querySelector<HTMLElement>(`[data-tab-id="${activeTab}"]`);
    if (activeEl) {
      const elLeft = activeEl.offsetLeft;
      const elRight = elLeft + activeEl.offsetWidth;
      if (elLeft < el.scrollLeft || elRight > el.scrollLeft + el.clientWidth) {
        el.scrollTo({ left: elLeft - 24, behavior: "smooth" });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  return (
    <div className="relative flex items-center gap-2 border-b border-[#e3e6e6] py-3">
      <button
        type="button"
        aria-label="Scroll categories left"
        onClick={() => scrollBy(-320)}
        disabled={!canScrollLeft}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d5d9d9] bg-white disabled:opacity-30"
      >
        <ChevronLeft size={18} />
      </button>

      <div
        ref={scrollRef}
        className="flex flex-1 gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {tabs.map((tab) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              data-tab-id={tab.id}
              type="button"
              onClick={() => onSelect(tab.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
                active
                  ? "border-[#007185] bg-white text-[#0F1111] ring-1 ring-[#007185]"
                  : "border-[#d5d9d9] bg-white text-[#0F1111] hover:border-[#0F1111]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Scroll categories right"
        onClick={() => scrollBy(320)}
        disabled={!canScrollRight}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d5d9d9] bg-white disabled:opacity-30"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}