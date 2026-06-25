"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "../../components/navbar/Navbar";

// ─── Types ───────────────────────────────────────────────────────────────────
type Slide = { image: string };
type GridItem = { label: string; image: string; slug: string };
type Panel = { title: string; items: GridItem[]; cta: string };
type CarouselItem = { label: string; image: string; slug: string };
type CarouselSection = { title: string; cta: string; items: CarouselItem[] };
type HomepageCategory = {
  id: string;
  name: string;
  slug: string;
  image: string;
  panel: string;
};
type HomepageProduct = {
  id: string;
  label: string;
  slug: string;
  image: string;
  price: number | null;
  mrp: number | null;
  panel: string;
  sublabel: string | null;
};
type DealPanel = {
  title: string;
  type: "carousel" | "grid2x2" | "single" | "grid2x2-plain";
  items: {
    label: string;
    sublabel?: string;
    image: string;
    slug: string;
    price?: string;
    mrp?: string;
  }[];
  cta?: string;
};

// ─── Navigation helper ────────────────────────────────────────────────────────
function productHref(slug: string): string {
  return `/product/${slug}`;
}

function formatRupees(value?: number | null): string | undefined {
  return typeof value === "number"
    ? `Rs. ${value.toLocaleString("en-IN")}`
    : undefined;
}

function buildDealPanels(
  productMap: Record<string, HomepageProduct[]>,
): DealPanel[] {
  const dealConfig: Record<
    string,
    { title: string; type: DealPanel["type"]; cta?: string }
  > = {
    "deal-kitchen": {
      title: "Up to 60% off | Kitchen picks",
      type: "carousel",
    },
    "deal-wedding": {
      title: "Shop for wedding essentials",
      type: "grid2x2-plain",
      cta: "Explore more",
    },
    "deal-must-have": {
      title: "Must-have kitchen essentials",
      type: "single",
    },
    "deal-bestseller": {
      title: "Bestsellers in home & kitchen",
      type: "grid2x2",
      cta: "See more",
    },
  };

  return Object.entries(dealConfig)
    .filter(([key]) => productMap[key]?.length)
    .map(([key, config]) => ({
      ...config,
      items: productMap[key].map((p) => ({
        label: p.label,
        sublabel: p.sublabel ?? undefined,
        image: p.image,
        slug: p.slug,
        price: formatRupees(p.price),
        mrp: formatRupees(p.mrp),
      })),
    }));
}

// ─── Hero Slides ─────────────────────────────────────────────────────────────
const SLIDES: Slide[] = [
  {
    image:
      "https://images-eu.ssl-images-amazon.com/images/G/31/img26/Consumables/Grocery/PC-Hero_3000x1200._CB782932305_.jpg",
  },
  {
    image:
      "https://images-eu.ssl-images-amazon.com/images/G/31/2025/GW/UNREC/PC/78269._CB785061629_.jpg",
  },
  {
    image:
      "https://images-eu.ssl-images-amazon.com/images/G/31/img23/shrey/pc/march/Live_PC_Hero_Lifestyle_3000x1200-trimmer._CB784818353_.jpg",
  },
];

// ─── Footer Data ──────────────────────────────────────────────────────────────
const FOOTER_COLS = [
  {
    heading: "Get to Know Us",
    links: ["About Amazon", "Careers", "Press Releases", "Amazon Science"],
  },
  { heading: "Connect with Us", links: ["Facebook", "Twitter", "Instagram"] },
  {
    heading: "Make Money with Us",
    links: [
      "Sell on Amazon",
      "Sell under Amazon Accelerator",
      "Protect and Build Your Brand",
      "Amazon Global Selling",
      "Supply to Amazon",
      "Become an Affiliate",
      "Fulfilment by Amazon",
      "Advertise Your Products",
      "Amazon Pay on Merchants",
    ],
  },
  {
    heading: "Let Us Help You",
    links: [
      "Your Account",
      "Returns Centre",
      "Recalls and Product Safety Alerts",
      "100% Purchase Protection",
      "Amazon App Download",
      "Help",
    ],
  },
];

// Maps a footer link label to its icon, when one exists (keeps the
// lucide-react social icons actually in use instead of sitting unused).

const SUB_BRANDS = [
  { name: "AbeBooks", sub: "Books, art & collectibles" },
  { name: "Amazon Web Services", sub: "Scalable Cloud Computing Services" },
  { name: "Audible", sub: "Download Audio Books" },
  { name: "IMDb", sub: "Movies, TV & Celebrities" },
  { name: "Shopbop", sub: "Designer Fashion Brands" },
  { name: "Amazon Business", sub: "Everything For Your Business" },
  { name: "Amazon Music", sub: "Stream millions of songs" },
];

// ─── Shared Components ────────────────────────────────────────────────────────
function FadeImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [broken, setBroken] = useState(false);
  if (broken)
    return (
      <div className="flex h-full w-full items-center justify-center bg-stone-100 px-2 text-center text-[11px] text-stone-400">
        {alt}
      </div>
    );
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setBroken(true)}
      className={className}
    />
  );
}

// A clickable product tile: image + label, routes to the product page.
function ProductTile({
  label,
  image,
  slug,
  href,
  aspect = "aspect-[16/10]",
  imageClassName = "h-full w-full object-cover",
  labelClassName = "mt-1 line-clamp-2 text-xs text-stone-700",
}: {
  label: string;
  image: string;
  slug: string;
  href?: string;
  aspect?: string;
  imageClassName?: string;
  labelClassName?: string;
}) {
  return (
    <Link
      href={href ?? productHref(slug)}
      prefetch={false}
      className="group flex w-full flex-col text-left"
      aria-label={`View ${label}`}
    >
      <div
        className={`relative overflow-hidden rounded bg-stone-100 ${aspect}`}
      >
        <FadeImage
          src={image}
          alt={label}
          className={`${imageClassName} transition-transform duration-200 group-hover:scale-105`}
        />
      </div>
      <span
        className={`${labelClassName} group-hover:text-[#c7511f] group-hover:underline`}
      >
        {label}
      </span>
    </Link>
  );
}

// ─── Horizontal Carousel ──────────────────────────────────────────────────────
function HorizontalCarousel({ section }: { section: CarouselSection }) {
  const [offset, setOffset] = useState(0);
  const visible = 6;
  const max = section.items.length - visible;
  const prev = () => setOffset((o) => Math.max(0, o - 1));
  const next = () => setOffset((o) => Math.min(max, o + 1));

  return (
    <div className="bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-bold text-stone-900">{section.title}</h3>
        <a
          href="#"
          className="text-sm text-[#007185] hover:text-[#c7511f] hover:underline whitespace-nowrap ml-3"
        >
          {section.cta}
        </a>
      </div>
      <div className="relative">
        {offset > 0 && (
          <button
            type="button"
            onClick={prev}
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/70 p-2 hover:bg-white"
          >
            <ChevronLeft size={28} />
          </button>
        )}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300"
            style={{ transform: `translateX(-${offset * (100 / visible)}%)` }}
          >
            {section.items.map(({ label, image, slug }) => (
              <div key={slug} className="flex-none w-[calc(100%/6)] px-1">
                <ProductTile
                  label={label}
                  image={image}
                  slug={slug}
                  imageClassName="h-full w-full object-contain p-1"
                  labelClassName="mt-1 text-xs text-stone-700 line-clamp-2 text-center"
                />
              </div>
            ))}
          </div>
        </div>
        {offset < max && (
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/70 p-2 hover:bg-white"
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Deal Panel (image 2 style) ───────────────────────────────────────────────
function DealPanelCard({ panel }: { panel: DealPanel }) {
  const [idx, setIdx] = useState(0);
  const router = useRouter();

  if (panel.type === "grid2x2" || panel.type === "grid2x2-plain") {
    return (
      <div className="bg-white p-4 shadow-sm flex flex-col">
        <h3 className="mb-3 text-base font-bold text-stone-900 leading-snug">
          {panel.title}
        </h3>
        <div className="grid grid-cols-2 gap-2 flex-1">
          {panel.items.map(({ label, image, slug }) => (
            <ProductTile
              key={slug}
              label={label}
              image={image}
              slug={slug}
              aspect="aspect-video"
            />
          ))}
        </div>
        {panel.cta && (
          <a href="#" className="mt-3 text-sm text-[#007185] hover:underline">
            {panel.cta}
          </a>
        )}
      </div>
    );
  }

  // carousel-style single product panel
  const item = panel.items[idx] ?? panel.items[0];
  return (
    <div className="bg-white p-4 shadow-sm flex flex-col">
      <h3 className="mb-3 text-base font-bold text-stone-900 leading-snug">
        {panel.title}
      </h3>
      <div className="relative flex-1">
        <button
          type="button"
          onClick={() => router.push(productHref(item.slug))}
          className="block aspect-video w-full overflow-hidden rounded bg-stone-50"
          aria-label={`View ${item.label}`}
        >
          <FadeImage
            src={item.image}
            alt={item.label}
            className="h-full w-full object-contain p-2"
          />
        </button>
        {panel.items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-white/80 p-1"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() =>
                setIdx((i) => Math.min(panel.items.length - 1, i + 1))
              }
              className="absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-white/80 p-1"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>
      <p className="mt-2 text-xs text-stone-800 line-clamp-2">{item.label}</p>
      {item.price && (
        <p className="mt-1 text-sm">
          <span className="font-bold">{item.price}</span>{" "}
          {item.mrp && (
            <span className="text-stone-400 line-through text-xs">
              M.R.P: {item.mrp}
            </span>
          )}
        </p>
      )}
    </div>
  );
}

function SignInPanel({ onSignIn }: { onSignIn: () => void }) {
  return (
    <div className="flex flex-col gap-4">
      {/* Sign In Box */}
      <div className="bg-white p-4 shadow-sm">
        <h3 className="mb-4 text-base font-bold text-stone-900">
          Sign in for your best experience
        </h3>

        <button
          type="button"
          onClick={onSignIn}
          className="w-full rounded-full bg-[#ffd814] hover:bg-[#f7ca00] py-2 text-sm font-semibold"
        >
          Sign in securely
        </button>
      </div>

      {/* Advertisement */}
      <div className="bg-white p-2 shadow-sm">
        <img
          src="https://m.media-amazon.com/images/I/61-l-DKrlsL._AC_SY200_.jpg"
          alt="Advertisement"
          className="w-full object-cover"
        />
      </div>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      {/* Back to top */}
      <div
        className="bg-[#37475a] py-3 text-center text-sm text-white cursor-pointer hover:bg-[#4a5f74] transition-colors"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Back to top
      </div>

      {/* Main footer columns */}
      <div className="bg-[#232f3e] py-10">
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLS.map((col) => (
              <div key={col.heading}>
                <h4 className="mb-3 text-sm font-bold text-white">
                  {col.heading}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[#ddd] hover:text-white hover:underline"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="bg-[#37475a] h-px" />

      {/* Logo + selectors */}
      <div className="bg-[#232f3e] py-6">
        <div className="mx-auto max-w-7xl px-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {/* Amazon wordmark */}
          <div className="text-white font-bold text-2xl flex items-center gap-0.5">
            amazon
            <span
              className="text-[#f90] text-3xl leading-none ml-0.5"
              style={{ fontStyle: "italic" }}
            >
              ↗
            </span>
          </div>
          <div className="flex gap-3">
            <select className="rounded border border-stone-500 bg-[#232f3e] text-white text-sm px-3 py-1.5">
              <option>🌐 English</option>
              <option>हिन्दी</option>
              <option>தமிழ்</option>
            </select>
            <select className="rounded border border-stone-500 bg-[#232f3e] text-white text-sm px-3 py-1.5">
              <option>🇮🇳 India</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sub-brands */}
      <div className="bg-[#131a22] py-8">
        <div className="mx-auto max-w-7xl px-8">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {SUB_BRANDS.map((b) => (
              <a key={b.name} href="#" className="text-center hover:underline">
                <p className="text-sm font-semibold text-[#ddd]">{b.name}</p>
                <p className="text-xs text-stone-500">{b.sub}</p>
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-stone-500">
            <a href="#" className="hover:underline hover:text-stone-300">
              Conditions of Use &amp; Sale
            </a>
            <a href="#" className="hover:underline hover:text-stone-300">
              Privacy Notice
            </a>
            <a href="#" className="hover:underline hover:text-stone-300">
              Interest-Based Ads
            </a>
          </div>
          <p className="mt-2 text-center text-xs text-stone-600">
            © 1996-2026, Amazon.com, Inc. or its affiliates
          </p>
        </div>
      </div>
    </footer>
  );
}

const CONTAINER = "mx-auto max-w-[1500px] px-10";

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function HeroBanner() {
  const [panels, setPanels] = useState<Panel[]>([]);
  const [carouselSections, setCarouselSections] = useState<CarouselSection[]>(
    [],
  );
  const [dealPanels, setDealPanels] = useState<DealPanel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/homepage")
      .then((res) => {
        const { panelMap = {}, productMap = {} } = res.data;
        const categoryPanels = panelMap as Record<string, HomepageCategory[]>;
        const productPanels = productMap as Record<string, HomepageProduct[]>;
        // Map panelMap → PANELS shape
        const newPanels: Panel[] = Object.entries(categoryPanels).map(
          ([key, cats]) => ({
            title: key,
            cta: "Explore all",
            items: cats.map((c) => ({
              label: c.name,
              image: c.image,
              slug: c.slug,
            })),
          }),
        );

        // Map productMap → CarouselSections
        const carouselKeys = [
          "carousel-electronics",
          "carousel-small-biz",
          "carousel-home",
        ];
        const newCarousels: CarouselSection[] = carouselKeys
          .filter((k) => productPanels[k])
          .map((k) => ({
            title: k,
            cta: "See all offers",
            items: productPanels[k].map((p) => ({
              label: p.label,
              image: p.image,
              slug: p.slug,
            })),
          }));

        // Map productMap → DealPanels
        const newDeals: DealPanel[] = (productPanels["deal"] ?? []).map(
          (p) => ({
            title: p.label,
            type: "carousel" as const,
            items: [
              {
                label: p.label,
                image: p.image,
                slug: p.slug,
                price: p.price ? `₹${p.price}` : undefined,
                mrp: p.mrp ? `₹${p.mrp}` : undefined,
              },
            ],
          }),
        );

        setPanels(newPanels);
        setCarouselSections(newCarousels);
        setDealPanels(
          newDeals.length ? newDeals : buildDealPanels(productPanels),
        );
        setLoading(false);
      })
      .catch(() => {
        setPanels([]);
        setCarouselSections([]);
        setDealPanels([]);
        setLoading(false);
      });
  }, []);

  const [active, setActive] = useState(0);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const id = setInterval(
      () => setActive((i) => (i + 1) % SLIDES.length),
      5000,
    );
    return () => clearInterval(id);
  }, []);

  const prev = () => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setActive((i) => (i + 1) % SLIDES.length);
  const slide = SLIDES[active];

  return (
    <>
      <Navbar />
      <div className="bg-[#e3e6e6]">
        {/* ── Hero Carousel ───────────────────────────── */}
        <section className={CONTAINER}>
          <div className="relative mx-auto max-w-[1500px] h-[350px] sm:h-[450px] md:h-[600px] overflow-hidden">
            <button
              type="button"
              onClick={() =>
                router.push(productHref(`featured-deal-${active + 1}`))
              }
              className="absolute inset-0 block h-full w-full cursor-pointer"
              aria-label="View featured deal"
            >
              <FadeImage
                key={slide.image}
                src={slide.image}
                alt=""
                className="h-full w-full object-cover"
              />
            </button>
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#e3e6e6] to-transparent" />
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="
    absolute
    left-[28px]
    top-[125px]
    z-20
    h-[250px]
    w-[60px]
    flex items-start justify-center
    pt-8
  "
            >
              <ChevronLeft size={42} className="text-black stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="
    absolute
    right-[28px]
    top-[125px]
    z-20
    h-[250px]
    w-[60px]
    flex items-start justify-center
    pt-8
  "
            >
              <ChevronRight size={42} className="text-black stroke-[1.5]" />
            </button>
            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-1.5 w-6 rounded-full transition-colors ${i === active ? "bg-stone-800" : "bg-stone-800/30"}`}
                />
              ))}
            </div>
          </div>

          {/* ── Category Panel Grid (overlaps hero) ──── */}
          <div className="relative z-10 -mt-[320px] pb-6">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {loading && (
                <div className="bg-white p-4 shadow-sm">
                  <div className="mb-3 h-5 w-32 rounded bg-stone-200" />
                  <div className="grid grid-cols-2 gap-3">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i}>
                        <div className="aspect-[16/10] rounded bg-stone-100" />
                        <div className="mt-2 h-3 rounded bg-stone-100" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {(user ? panels : panels.slice(0, 3)).map((panel) => (
                <div key={panel.title} className="bg-white p-4 shadow-sm">
                  <h3 className="mb-3 text-base font-bold text-stone-900">
                    {panel.title}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {panel.items.map(({ label, image, slug }) => (
                      <ProductTile
                        key={slug}
                        label={label}
                        image={image}
                        slug={slug}
                        href={`/category/${slug}`}
                        labelClassName="mt-1 line-clamp-2 text-xs text-stone-700"
                      />
                    ))}
                  </div>
                  <a
                    href="#"
                    className="mt-3 inline-block text-sm text-[#007185] hover:text-[#c7511f] hover:underline"
                  >
                    {panel.cta}
                  </a>
                </div>
              ))}
              {!user && (
                <SignInPanel onSignIn={() => router.push("/ap/signin")} />
              )}
            </div>
          </div>
        </section>

        {/* ── Horizontal Carousel Sections (Image 1 & lower Image 2) ── */}
        <section className={`${CONTAINER} pb-6 space-y-4`}>
          {carouselSections.map((section) => (
            <HorizontalCarousel key={section.title} section={section} />
          ))}
        </section>

        {/* ── Deal Panels 4-col (Image 2 top) ─────── */}
        <section className={`${CONTAINER} pb-8`}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dealPanels.map((panel) => (
              <DealPanelCard key={panel.title} panel={panel} />
            ))}
          </div>
        </section>
        {/* ── Footer (Image 3) ─────────────────────── */}
        <Footer />
      </div>
    </>
  );
}
