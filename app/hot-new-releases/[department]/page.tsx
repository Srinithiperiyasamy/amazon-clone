import { notFound } from "next/navigation";
import Navbar from "../../../components/navbar/Navbar";
import Footer from "../../../components/footer/Footer";
import SectionTabs from "../../../components/SectionTabs/SectionTabs";
import DepartmentPageContent from "../../../components/DepartmentPageContent/DepartmentPageContent";
import { getDepartment, getDepartmentProducts, departments } from "../../../lib/bestsellerData";

export function generateStaticParams() {
  return departments.map((d) => ({ department: d.slug }));
}

export default function HotNewReleasesDepartmentPage({
  params,
}: {
  params: { department: string };
}) {
  const department = getDepartment(params.department);
  if (!department) return notFound();

  const products = getDepartmentProducts(department);

  return (
    <>
      <Navbar />
      <SectionTabs />
      <DepartmentPageContent mode="hot-new-releases" department={department} products={products} />
      <Footer />
    </>
  );
}