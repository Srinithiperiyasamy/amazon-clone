"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { ChevronDown, Star } from "lucide-react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

type ProductType = {
  id: string;
  label: string;
  slug: string;
  image: string;
  price: number | null;
  mrp: number | null;
};

type CategoryType = {
  id: string;
  name: string;
  slug: string;
  product: ProductType[];
};

function formatRupees(value: number | null | undefined) {
  return typeof value === "number" ? `₹${value.toLocaleString("en-IN")}` : "";
}

function discount(price: number | null, mrp: number | null) {
  if (!price || !mrp || mrp <= price) return null;
  return Math.round(((mrp - price) / mrp) * 100);
}

function ratingFor(index: number) {
  return (3.7 + (index % 6) / 10).toFixed(1);
}

export default function CategoryPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [category, setCategory] = useState<CategoryType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;

    async function fetchCategory() {
      try {
        setLoading(true);
        setError(false);
        const res = await axios.get(`/api/categories/${slug}`);
        setCategory(res.data);
      } catch (err) {
        console.error("Failed to fetch category:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchCategory();
  }, [slug]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-white text-stone-950 flex items-center justify-center">
          <p className="text-lg">Loading category...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !category) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-white text-stone-950 flex flex-col items-center justify-center p-6">
          <h1 className="text-2xl font-bold">Category Not Found</h1>
          <p className="mt-2 text-stone-600">The category you are looking for does not exist.</p>
          <Link href="/" className="mt-4 text-[#007185] hover:underline">
            Back to homepage
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const brands = Array.from(
    new Set(
      category.product
        .map((product) => product.label.split(" ")[0])
        .filter(Boolean),
    ),
  ).slice(0, 6);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white text-stone-950">
        <div className="border-b border-stone-300 bg-white">
          <div className="flex h-10 items-center gap-8 overflow-x-auto px-8 text-[13px] text-stone-700">
            <Link href="/" className="font-semibold">
              Amazon Home
            </Link>
            <span>Kitchen &amp; Home Appliances</span>
            <span>Large Appliances</span>
            <span>Kitchen &amp; Dining</span>
            <span>Furniture</span>
            <span>Home Improvement</span>
            <span>Lighting</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-stone-300 px-3 py-2 text-sm">
          <span>{category.product.length} results</span>
          <button
            type="button"
            className="flex items-center gap-1 rounded-lg border border-stone-400 px-3 py-1 text-xs"
          >
            Sort by: <span className="font-semibold">Bestselling</span>
            <ChevronDown size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr]">
          <aside className="hidden border-r border-stone-200 px-3 py-5 text-sm md:block">
            <h2 className="mb-2 font-bold">Eligible for Free Shipping</h2>
            <label className="mb-2 flex items-center gap-2">
              <span className="h-4 w-4 rounded-sm border border-stone-400" />
              Free Shipping
            </label>
            <p className="mb-5 leading-snug">
              Get FREE Shipping on eligible orders shipped by Amazon
            </p>

            <h2 className="mb-2 font-bold">Category</h2>
            <p className="mb-1 text-stone-700">&lt; Home &amp; Kitchen</p>
            <p className="mb-2 pl-3 font-bold">
              Deals on {category.name} - Great Summer Sale
            </p>
            <p className="mb-1 pl-6">Heating, Cooling &amp; Air Quality</p>
            <p className="mb-5 pl-6">Kitchen &amp; Home Appliances</p>

            {brands.length > 0 && (
              <>
                <h2 className="mb-2 font-bold">Brands</h2>
                <div className="mb-5 space-y-2">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-sm border border-stone-400" />
                      {brand}
                    </label>
                  ))}
                </div>
              </>
            )}

            <h2 className="mb-2 font-bold">Customer Reviews</h2>
            <div className="flex items-center gap-1 text-sm">
              <span className="flex text-[#ffa41c]">
                {[0, 1, 2, 3].map((i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
                <Star size={16} />
              </span>
              <span>&amp; Up</span>
            </div>
          </aside>

          <section className="px-4 py-6">
            <h1 className="text-2xl font-bold">Results</h1>
            <p className="mt-1 text-sm text-stone-600">
              Check each product page for other buying options.
            </p>

            {category.product.length === 0 ? (
              <div className="mt-8 rounded border border-stone-200 p-8 text-center">
                <p className="font-semibold">No products found for {category.name}.</p>
                <p className="mt-1 text-sm text-stone-600">
                  Add products with categoryId "{category.id}" in the seed file.
                </p>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.product.map((product, index) => {
                  const off = discount(product.price, product.mrp);
                  return (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      prefetch={false}
                      className="group border border-stone-100 p-3 hover:shadow-sm"
                    >
                      <div className="flex h-[240px] items-center justify-center bg-stone-50">
                        <img
                          src={product.image}
                          alt={product.label}
                          className="max-h-[220px] w-full object-contain mix-blend-multiply"
                        />
                      </div>
                      <h2 className="mt-3 line-clamp-4 min-h-[88px] text-lg leading-snug group-hover:text-[#c7511f] group-hover:underline">
                        {product.label}
                      </h2>
                      <div className="mt-2 flex items-center gap-1 text-sm">
                        <span>{ratingFor(index)}</span>
                        <span className="flex text-[#ffa41c]">
                          {[0, 1, 2, 3].map((i) => (
                            <Star key={i} size={14} fill="currentColor" />
                          ))}
                          <Star size={14} />
                        </span>
                        <span className="text-[#007185]">
                          ({(102 + index * 221).toLocaleString("en-IN")})
                        </span>
                      </div>
                      {product.price ? (
                        <div className="mt-2">
                          <span className="text-2xl">
                            {formatRupees(product.price)}
                          </span>
                          {product.mrp && (
                            <span className="ml-1 text-sm text-stone-600">
                              M.R.P:{" "}
                              <span className="line-through">
                                {formatRupees(product.mrp)}
                              </span>
                            </span>
                          )}
                          {off && (
                            <span className="ml-1 text-sm">({off}% off)</span>
                          )}
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="mt-3 w-full rounded-full border border-stone-400 py-1.5 text-sm"
                        >
                          See options
                        </button>
                      )}
                      <p className="mt-1 text-sm text-stone-700">
                        {index % 2 === 0 ? "300+" : "100+"} bought in past month
                      </p>
                      <p className="mt-1 text-sm font-semibold">
                        FREE delivery as soon as Sun, 21 Jun, 7 am - 9 pm
                      </p>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
