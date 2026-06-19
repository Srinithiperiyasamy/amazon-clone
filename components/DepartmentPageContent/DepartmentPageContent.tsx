import type { Department, Product } from "../../lib/bestsellerData";
import DepartmentSidebar from "../DepartmentSidebar/DepartmentSidebar";
import ProductCard from "../ProductCard/ProductCard";

export default function DepartmentPageContent({
  mode,
  department,
  products,
}: {
  mode: "bestsellers" | "hot-new-releases";
  department: Department;
  products: Product[];
}) {
  const bannerTitle =
    mode === "bestsellers" ? "Amazon Bestsellers" : "Amazon Hot New Releases";
  const bannerSubtitle =
    mode === "bestsellers"
      ? "Our most popular products based on sales. Updated frequently."
      : "Our bestselling new and future releases. Updated frequently.";
  const sectionLabel = mode === "bestsellers" ? "Bestsellers" : "Hot New Releases";

  return (
    <>
      <div className="bg-[#0F6674] py-12 text-center text-white">
        <h1 className="text-4xl font-semibold">{bannerTitle}</h1>
        <p className="mt-2 text-sm text-white/80">{bannerSubtitle}</p>
      </div>

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-6">
        <DepartmentSidebar basePath={`/${mode}`} activeDepartment={department} />

        <main className="min-w-0 flex-1">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            {sectionLabel} in {department.name}
          </h2>
          <div className="grid grid-cols-3 gap-x-6 gap-y-10">
            {products.map((product) => (
              <ProductCard key={product.rank} product={product} />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}