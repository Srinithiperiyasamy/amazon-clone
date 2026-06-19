"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SectionTabs() {
  const pathname = usePathname();
  const onBestsellers = pathname?.startsWith("/bestsellers");
  const onHotNewReleases = pathname?.startsWith("/hot-new-releases");

  return (
    <div className="border-b border-gray-200">
      <div className="mx-auto flex max-w-7xl gap-6 px-6 text-sm font-medium">
        <Link
          href="/bestsellers"
          className={
            onBestsellers
              ? "border-b-2 border-gray-900 py-3 text-gray-900"
              : "py-3 text-gray-500 hover:text-gray-900"
          }
        >
          Bestsellers
        </Link>
        <Link
          href="/hot-new-releases"
          className={
            onHotNewReleases
              ? "border-b-2 border-gray-900 py-3 text-gray-900"
              : "py-3 text-gray-500 hover:text-gray-900"
          }
        >
          Hot New Releases
        </Link>
      </div>
    </div>
  );
}