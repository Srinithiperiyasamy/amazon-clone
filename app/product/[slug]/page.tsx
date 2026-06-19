import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MapPin, Star } from "lucide-react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function formatRupees(value: number | null | undefined) {
  return typeof value === "number" ? `₹${value.toLocaleString("en-IN")}` : "";
}

function discount(price: number | null, mrp: number | null) {
  if (!price || !mrp || mrp <= price) return null;
  return Math.round(((mrp - price) / mrp) * 100);
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product) notFound();

  const off = discount(product.price, product.mrp);
  const categoryName = product.category?.name ?? product.panel;
  const categorySlug = product.category?.slug;
  const thumbnails = [product.image, product.image, product.image, product.image];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white text-stone-950">
        <div className="mx-auto max-w-[1500px] px-6 py-6">
          <nav className="mb-6 flex flex-wrap items-center gap-1 text-xs text-stone-600">
            <Link href="/" className="hover:text-[#c7511f] hover:underline">
              Home &amp; Kitchen
            </Link>
            <ChevronRight size={12} />
            {categorySlug ? (
              <Link
                href={`/category/${categorySlug}`}
                className="hover:text-[#c7511f] hover:underline"
              >
                {categoryName}
              </Link>
            ) : (
              <span>{categoryName}</span>
            )}
            <ChevronRight size={12} />
            <span>{product.label.split(" ").slice(0, 3).join(" ")}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[92px_minmax(360px,560px)_minmax(360px,1fr)_244px]">
            <aside className="hidden space-y-3 lg:block">
              {thumbnails.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  className={`flex h-14 w-14 items-center justify-center rounded-lg border bg-white p-1 ${
                    index === 0 ? "border-[#007185]" : "border-stone-300"
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                  />
                </button>
              ))}
              <button
                type="button"
                className="h-12 w-12 rounded-lg border border-stone-300 text-sm text-stone-600"
              >
                9+
              </button>
            </aside>

            <section className="flex min-h-[520px] items-center justify-center bg-white">
              <img
                src={product.image}
                alt={product.label}
                className="max-h-[520px] w-full object-contain"
              />
            </section>

            <section>
              <h1 className="text-2xl font-medium leading-snug">
                {product.label}
              </h1>
              <p className="mt-2 text-sm text-[#007185]">
                Visit the {product.label.split(" ")[0]} Store
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 border-b border-stone-300 pb-3 text-sm">
                <span>4.1</span>
                <span className="flex text-[#ffa41c]">
                  {[0, 1, 2, 3].map((i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                  <Star size={15} />
                </span>
                <span className="text-[#007185]">(730)</span>
              </div>

              <p className="mt-3 inline-block rounded-sm bg-[#232f3e] px-2 py-1 text-xs font-bold text-white">
                Amazon&apos;s Choice
              </p>
              <p className="mt-3 text-sm font-semibold">
                100+ bought in past month
              </p>

              <div className="mt-4 border-t border-stone-300 pt-4">
                {off && (
                  <span className="mr-2 align-top text-2xl text-[#cc0c39]">
                    -{off}%
                  </span>
                )}
                {product.price ? (
                  <span className="text-3xl">
                    {formatRupees(product.price)}
                  </span>
                ) : (
                  <span className="text-2xl">See available options</span>
                )}
                {product.mrp && (
                  <p className="mt-1 text-sm text-stone-600">
                    M.R.P:{" "}
                    <span className="line-through">
                      {formatRupees(product.mrp)}
                    </span>
                  </p>
                )}
                <p className="mt-1 text-sm">Inclusive of all taxes</p>
                <p className="mt-1 text-sm">
                  EMI starts at ₹2,215. No Cost EMI available{" "}
                  <span className="text-[#007185]">EMI options</span>
                </p>
              </div>

              <div className="mt-5">
                <h2 className="font-bold">Offers</h2>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {["Bank Offer", "No Cost EMI", "Cashback"].map((offer) => (
                    <div
                      key={offer}
                      className="rounded border border-stone-200 p-3 shadow-sm"
                    >
                      <p className="text-sm font-bold">{offer}</p>
                      <p className="mt-1 text-sm text-stone-700">
                        Up to ₹3,000 savings on selected cards.
                      </p>
                      <p className="mt-2 text-sm text-[#007185]">1 offer</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <aside className="rounded-lg border border-stone-300 p-4 text-sm">
              <div className="border-b border-stone-200 pb-3">
                <label className="flex items-start justify-between gap-3">
                  <span>
                    <span className="block font-bold">With Exchange</span>
                    <span className="text-[#b12704]">Up to ₹8,490.00 off</span>
                  </span>
                  <span className="h-4 w-4 rounded-full border border-stone-400" />
                </label>
              </div>
              <div className="border-b border-stone-200 py-3">
                <label className="flex items-start justify-between gap-3">
                  <span>
                    <span className="block font-bold">Without Exchange</span>
                    <span className="font-bold text-[#b12704]">
                      {product.price ? formatRupees(product.price) : "See price"}
                    </span>
                  </span>
                  <span className="h-4 w-4 rounded-full border-4 border-[#007185]" />
                </label>
              </div>
              <p className="mt-4 font-semibold">
                FREE scheduled delivery as soon as Sunday, 21 June, 7 am - 9 pm.
              </p>
              <p className="mt-2 flex gap-1 text-[#007185]">
                <MapPin size={16} />
                Delivering to Madurai 625016 - Update location
              </p>
              <p className="mt-4 text-lg text-[#007600]">In stock</p>
              <select className="mt-3 w-full rounded border border-stone-400 px-3 py-2">
                <option>Quantity: 1</option>
                <option>Quantity: 2</option>
                <option>Quantity: 3</option>
              </select>
              <button
                type="button"
                className="mt-3 w-full rounded-full bg-[#ffd814] py-2 hover:bg-[#f7ca00]"
              >
                Add to cart
              </button>
              <button
                type="button"
                className="mt-2 w-full rounded-full bg-[#ffa41c] py-2 hover:bg-[#fa8900]"
              >
                Buy Now
              </button>
              <dl className="mt-4 grid grid-cols-[70px_1fr] gap-y-2 text-xs">
                <dt className="text-stone-600">Ships from</dt>
                <dd>Amazon</dd>
                <dt className="text-stone-600">Sold by</dt>
                <dd className="text-[#007185]">DAWNTECH ELECTRONICS</dd>
                <dt className="text-stone-600">Payment</dt>
                <dd className="text-[#007185]">Secure transaction</dd>
              </dl>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
