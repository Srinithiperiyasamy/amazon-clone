"use client";

import { TabDef } from "../data/dealsData";

export default function TopDealsNav({
  items,
  activeId,
  onSelect,
}: {
  items: TabDef[];
  activeId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#e3e6e6] pb-3">
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={`text-[14px] ${
              active ? "font-bold text-[#0F1111] underline" : "text-[#0F1111] hover:underline"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}