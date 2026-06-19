import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import SectionTabs from "../../components/SectionTabs/SectionTabs";
import DepartmentSidebar from "../../components/DepartmentSidebar/DepartmentSidebar";
import CategoryCarousel from "../../components/CategoryCarousel/CategoryCarousel";
import { bestsellerCategories, departments } from "../../lib/bestsellerData";

export default function BestsellersPage() {
  return (
    <>
      <Navbar />
      <SectionTabs />

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-6">
        <DepartmentSidebar basePath="/bestsellers" />

        <main className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold text-gray-900">
            Amazon Bestsellers
          </h1>
          <p className="mb-8 mt-1 text-sm text-gray-600">
            Our most popular products based on sales. Updated frequently.
          </p>

          {bestsellerCategories.map((category) => {
            const dept = departments.find((d) => d.name === category.title);
            return (
              <CategoryCarousel
                key={category.title}
                category={category}
                sectionLabel="Bestsellers"
                seeMoreHref={dept ? `/bestsellers/${dept.slug}` : "#"}
              />
            );
          })}

          <div className="mt-4 border-t border-gray-200 pt-4">
            <h3 className="text-sm font-bold text-gray-900">
              About Bestsellers
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              These frequently updated lists contain bestselling items.
            </p>
            <a
              href="#top"
              className="mt-6 block text-center text-xs text-[#007185] hover:underline"
            >
              Back to top
            </a>
          </div>
        </main>
      </div>

      <Footer />
    </>
  );
}
