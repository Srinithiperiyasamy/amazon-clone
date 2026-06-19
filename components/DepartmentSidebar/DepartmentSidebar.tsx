import Link from "next/link";
import { departments, type Department } from "../../lib/bestsellerData";

export default function DepartmentSidebar({
  basePath,
  activeDepartment,
}: {
  /** "/bestsellers" or "/hot-new-releases" — built so each section keeps its own drill-down */
  basePath: string;
  /** pass the active Department to switch into breadcrumb + subcategories mode */
  activeDepartment?: Department;
}) {
  if (activeDepartment) {
    return (
      <aside className="w-56 shrink-0">
        <Link
          href={basePath}
          className="mb-2 block text-sm text-[#007185] hover:underline"
        >
          ‹ Any Department
        </Link>
        <p className="mb-1 text-sm font-bold text-gray-900">{activeDepartment.name}</p>
        {activeDepartment.subcategories && (
          <ul className="space-y-1.5 border-l border-gray-200 pl-3">
            {activeDepartment.subcategories.map((sub) => (
              <li key={sub}>
                <a
                  href="#"
                  className="text-sm text-gray-700 hover:text-[#C7511F] hover:underline"
                >
                  {sub}
                </a>
              </li>
            ))}
          </ul>
        )}
      </aside>
    );
  }

  return (
    <aside className="hidden w-56 shrink-0 md:block">
      <h3 className="mb-2 text-sm font-bold text-black-800">Any Department</h3>
      <ul className="space-y-1.5">
        {departments.map((dept) => (
          <li key={dept.slug}>
            <Link
              href={`${basePath}/${dept.slug}`}
              className="text-sm text-gray-700 hover:text-[#C7511F] hover:underline"
            >
              {dept.name}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}