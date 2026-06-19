import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import SectionTabs from "../../components/SectionTabs/SectionTabs";
import DepartmentSidebar from "../../components/DepartmentSidebar/DepartmentSidebar";
import CategoryCarousel from "../../components/CategoryCarousel/CategoryCarousel";
import { hotNewReleaseCategories, departments } from "../../lib/bestsellerData";

export default function HotNewReleasesPage() {
  return (
    <>
      <Navbar />
      <SectionTabs />

      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-6">
        <DepartmentSidebar basePath="/hot-new-releases" />

        <main className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Amazon Hot New Releases</h1>
          <p className="mb-8 mt-1 text-sm text-gray-600">
            Our bestselling new and future releases. Updated frequently.
          </p>

          {hotNewReleaseCategories.map((category) => {
            const dept = departments.find((d) => d.name === category.title);
            return (
              <CategoryCarousel
                key={category.title}
                category={category}
                sectionLabel="Hot New Releases"
                seeMoreHref={dept ? `/hot-new-releases/${dept.slug}` : "#"}
              />
            );
          })}
        </main>
      </div>

      <Footer />
    </>
  );
}