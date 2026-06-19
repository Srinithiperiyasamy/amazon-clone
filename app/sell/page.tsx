"use client";

import { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import Footer from '../../components/footer/Footer';

const photo = (seed: string, w: number, h: number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

// ─── Sticky sub-header (logo + Start Selling) ─────────────────────────────────
function SellHeader() {
  return (
    <div className="sticky top-0 z-40 flex items-center justify-between border-b border-stone-200 bg-white px-6 py-3 shadow-sm">
      <div className="flex flex-col items-start">
        <span className="text-[22px] font-bold leading-none tracking-tight text-stone-900">
          amazon
          <span className="text-[11px] font-normal text-stone-500">.in</span>
        </span>
        <svg width="56" height="9" viewBox="0 0 58 10" className="-mt-0.5">
          <path
            d="M2 2 C 18 12, 40 12, 56 2"
            fill="none"
            stroke="#f90"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M52 0 L57 2 L53 6" fill="#f90" />
        </svg>
      </div>
      <button className="rounded-full border-2 border-[#e77600] bg-[#febd69] px-5 py-1.5 text-[14px] font-bold text-stone-900 hover:bg-[#f3a847] transition-colors">
        Start Selling
      </button>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="bg-[#f3f3f3] px-8 py-14 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:items-center">
        {/* Left text */}
        <div className="flex-1">
          <h1 className="text-[48px] font-black leading-[1.1] text-stone-900 md:text-[56px]">
            ZERO referral fee on over{" "}
            <span className="text-[#e77600]">12.5 crore products</span>
          </h1>
          <p className="mt-5 text-[17px] font-semibold text-stone-700">
            Register with a valid GSTIN and an active bank account to become an
            Amazon.in seller.
          </p>
          <button className="mt-7 rounded-full border-2 border-[#e77600] bg-white px-8 py-3 text-[15px] font-bold text-stone-900 hover:bg-[#febd69] transition-colors shadow-sm">
            Start Selling
          </button>
        </div>

        {/* Right illustration placeholder */}
        <div className="relative flex-shrink-0">
          <div className="relative h-[320px] w-[380px] overflow-hidden rounded-xl bg-[#f8e8c8]">
            <img
              src={photo("seller-shop-setup", 760, 640)}
              alt="Seller shop"
              className="h-full w-full object-cover opacity-80"
            />
            {/* Fee Drop badge */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 rounded bg-white px-3 py-1 shadow text-center">
              <p className="text-[11px] font-bold text-[#e77600]">
                Fee Drop Live Now
              </p>
              <div className="mt-1 flex gap-2 text-[9px] text-stone-600">
                <span>✅ List New Products on Amazon</span>
                <span>✅ Price More Competitively</span>
                <span>✅ Reinvest Savings Into Business</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Fee Drop Highlights ──────────────────────────────────────────────────────
const FEE_HIGHLIGHTS = [
  {
    icon: "🟠",
    iconLabel: "Zero",
    title: "Zero Referral Fee",
    sub: "(Under ₹1000)",
    highlight: "Zero",
  },
  {
    icon: "📦",
    iconLabel: "₹15",
    title: "Save ₹15 per order",
    sub: "(Easy Ship under ₹300 Products)",
    highlight: "₹15",
  },
  {
    icon: "📉",
    iconLabel: "4–9.5%",
    title: "4%–9.5% Lower Fees",
    sub: "(Products above ₹1,000)",
    highlight: "4%–9.5%",
  },
  {
    icon: "🚚",
    iconLabel: "₹20–₹26",
    title: "Lower Closing Fees",
    sub: "(₹20–₹26 per order)\n(Self Ship)",
    highlight: "₹20–₹26",
  },
];

function FeeDrop() {
  return (
    <section className="bg-[#1a1f2e] px-6 py-14 text-white">
      <h2 className="mb-12 text-center text-[36px] font-extrabold">
        Fee Drop Highlights
      </h2>

      {/* Timeline row */}
      <div className="mx-auto max-w-5xl">
        {/* Icons */}
        <div className="grid grid-cols-4 gap-4 mb-0">
          {FEE_HIGHLIGHTS.map((h) => (
            <div key={h.title} className="flex flex-col items-center">
              <div className="mb-3 flex h-[100px] w-[100px] items-center justify-center rounded-full bg-[#e77600] text-[16px] font-black text-white shadow-lg">
                {h.iconLabel}
              </div>
            </div>
          ))}
        </div>

        {/* Orange timeline line */}
        <div className="relative mx-auto mb-8 h-[4px] w-full bg-[#e77600]">
          <div className="absolute left-[12.5%] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white border-4 border-[#e77600]" />
          <div className="absolute left-[37.5%] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white border-4 border-[#e77600]" />
          <div className="absolute left-[62.5%] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white border-4 border-[#e77600]" />
          <div className="absolute left-[87.5%] top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-white border-4 border-[#e77600]" />
        </div>

        {/* Labels */}
        <div className="grid grid-cols-4 gap-4 text-center">
          {FEE_HIGHLIGHTS.map((h) => (
            <div key={h.title}>
              <p className="text-[15px] font-bold">
                <span className="text-[#e77600]">{h.highlight}</span>{" "}
                {h.title.replace(h.highlight, "").trim()}
              </p>
              {h.sub.split("\n").map((s, i) => (
                <p key={i} className="text-[13px] text-stone-300">
                  {s}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button className="rounded-full border-2 border-white bg-transparent px-8 py-2 text-[14px] font-semibold text-white hover:bg-white hover:text-stone-900 transition-colors">
            Know more
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Big Savings – Product Cards ──────────────────────────────────────────────
const PRODUCT_CARDS = [
  {
    name: "Saree",
    price: "₹299",
    ship: "Easy Ship",
    weight: "<500gm",
    earlier: "₹65",
    now: "₹55",
    save: "₹15",
    img: photo("saree-product", 300, 300),
  },
  {
    name: "Oil",
    price: "₹249",
    ship: "Easy Ship",
    weight: "1kg-2kg",
    earlier: "₹135",
    now: "₹120",
    save: "₹15",
    img: photo("cooking-oil", 300, 300),
  },
  {
    name: "Cushion Cover",
    price: "₹800",
    ship: "FC",
    weight: "<500gm",
    earlier: "₹186",
    now: "₹107",
    save: "₹79",
    img: photo("cushion-cover", 300, 300),
  },
  {
    name: "Power Bank",
    price: "₹999",
    ship: "Easy Ship",
    weight: "500gm-1kg",
    earlier: "₹264",
    now: "₹65",
    save: "₹199",
    img: photo("power-bank-product", 300, 300),
  },
  {
    name: "Shoe",
    price: "₹700",
    ship: "Easy Ship",
    weight: "500gm-1kg",
    earlier: "₹228",
    now: "₹120",
    save: "₹108",
    img: photo("shoe-product", 300, 300),
  },
  {
    name: "Jacket",
    price: "₹999",
    ship: "FC",
    weight: "1kg-2kg",
    earlier: "₹313",
    now: "₹134",
    save: "₹179",
    img: photo("jacket-product", 300, 300),
  },
  {
    name: "Toy drone",
    price: "₹999",
    ship: "Easy Ship",
    weight: "500gm-1kg",
    earlier: "₹417",
    now: "₹118",
    save: "₹299",
    img: photo("toy-drone", 300, 300),
  },
  {
    name: "Headphone",
    price: "₹950",
    ship: "FC",
    weight: "500gm-1kg",
    earlier: "₹263",
    now: "₹98",
    save: "₹165",
    img: photo("headphone-product", 300, 300),
  },
];

function BigSavings() {
  return (
    <section className="bg-white px-6 py-14">
      <h2 className="mb-10 text-center text-[32px] font-extrabold text-stone-900">
        Big savings with the new fee reductions
      </h2>

      <div className="mx-auto max-w-4xl grid grid-cols-2 gap-4 sm:grid-cols-4">
        {PRODUCT_CARDS.map((card) => (
          <div
            key={card.name}
            className="rounded-lg border border-stone-200 bg-white overflow-hidden shadow-sm"
          >
            <div className="relative h-[120px] bg-stone-50">
              <img
                src={card.img}
                alt={card.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-2 left-2 rounded bg-[#1a1f2e] px-1.5 py-0.5 text-[10px] font-bold text-white">
                {card.price}
              </span>
            </div>
            <div className="p-2">
              <p className="text-[12px] font-bold text-stone-900">
                {card.name}
              </p>
              <div className="mt-1 flex items-center gap-1 text-[10px] text-stone-500">
                <span>🚚 {card.ship}</span>
                <span>·</span>
                <span>⚖️ {card.weight}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-[11px]">
                <span className="text-stone-400 line-through">
                  Earlier {card.earlier}
                </span>
                <span className="font-bold text-stone-900">Now {card.now}</span>
              </div>
              <div className="mt-1 rounded bg-green-700 px-2 py-0.5 text-center text-[10px] font-bold text-white">
                Save ₹ {card.save} / unit
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-[13px] text-stone-400 underline cursor-pointer hover:text-stone-600">
        Check revised fees across all categories
      </p>
    </section>
  );
}

// ─── Multi-unit savings + Amazon Bazaar ──────────────────────────────────────
function ExtrabenefitsSection() {
  return (
    <section className="bg-stone-50 px-6 py-10">
      <div className="mx-auto max-w-4xl rounded-xl border border-stone-200 bg-white p-8 flex flex-col md:flex-row gap-8">
        {/* Left text */}
        <div className="flex-1 space-y-6">
          {/* Multi-unit */}
          <div>
            <p className="text-[15px] text-stone-800 leading-relaxed">
              Sellers can now get further benefits on multi-unit purchases,
              enjoying up to <strong>90%+ savings</strong> in fees on additional
              units sold. By creating promotions like "Buy 2, Get 10% Off",
              sellers can maximize their savings under the new fee structure.
            </p>
            <a
              href="#"
              className="mt-2 inline-block text-[13px] font-semibold text-[#007185] hover:underline"
            >
              Create promotions here
            </a>
          </div>

          <hr className="border-stone-200" />

          {/* Amazon Bazaar */}
          <div>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#e77600] px-3 py-1 text-[12px] font-bold text-[#e77600]">
              🛒 Amazon Bazaar
            </span>
            <p className="mt-3 text-[15px] text-stone-800 leading-relaxed">
              Sellers on Amazon Bazaar will continue to enjoy zero referral fees
              on numerous products across a wide spectrum of categories, and can
              now benefit from reduction of up to{" "}
              <strong>₹18 in weight handling fees!</strong>
            </p>
            <a
              href="#"
              className="mt-2 inline-block text-[13px] font-semibold text-[#007185] hover:underline"
            >
              Other benefits
            </a>
          </div>
        </div>

        {/* Right illustration */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <div className="relative h-[220px] w-[160px] overflow-hidden rounded-xl bg-[#febd69]">
            <img
              src={photo("seller-referral-fee", 320, 440)}
              alt="0% Referral Fee"
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[48px] font-black leading-none text-stone-900">
                0%
              </p>
              <div className="mt-2 bg-[#e77600] px-4 py-2 text-center">
                <p className="text-[13px] font-black uppercase text-white leading-tight">
                  REFERRAL
                  <br />
                  FEE
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How to Sell ──────────────────────────────────────────────────────────────
const HOW_STEPS = [
  {
    step: "STEP 1: Register your account",
    desc: "Register on Amazon with GST/PAN details and an active bank account",
    img: photo("register-account-amazon", 200, 200),
  },
  {
    step: "STEP 2: Choose storage & shipping",
    desc: "Choose storage, packaging, and delivery options",
    img: photo("amazon-fulfillment", 200, 200),
  },
  {
    step: "STEP 3: List your products",
    desc: "List your products by providing product and brand details",
    img: photo("product-listing-laptop", 200, 200),
  },
  {
    step: "STEP 4: Complete orders & get paid",
    desc: "Deliver orders to customers on time and get paid within 7 days of delivery",
    img: photo("payment-received-phone", 200, 200),
  },
];

function HowToSell() {
  return (
    <section className="bg-white px-6 py-14">
      <div className="mx-auto max-w-5xl rounded-2xl border-2 border-[#007185]/30 p-10">
        <h2 className="mb-10 text-center text-[32px] font-extrabold text-stone-900">
          How to sell on Amazon.in?
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {HOW_STEPS.map((s) => (
            <div key={s.step} className="flex items-start gap-4">
              <div className="h-[80px] w-[80px] flex-shrink-0 overflow-hidden rounded-full border-4 border-[#007185]/20 bg-blue-50">
                <img
                  src={s.img}
                  alt={s.step}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-[14px] font-black uppercase tracking-wide text-[#e77600]">
                  {s.step}
                </p>
                <p className="mt-1 text-[13px] text-stone-700">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Sell ─────────────────────────────────────────────────────────────────
const WHY_CARDS = [
  {
    title: "Crores of customers",
    desc: "Reach crores of customers on Amazon.in, India's most visited shopping destination.",
    highlight: "crores of customers",
  },
  {
    title: "26,800 crorepati sellers",
    desc: "95,500 lakhpati sellers in 2023 alone. You could be next.",
    highlight: "26,800 crorepati sellers",
  },
  {
    title: "Unbeatable Reach",
    desc: "Deliver to 100% of India's serviceable pincodes, through Easy Ship & Fulfillment by Amazon.",
    highlight: "100% of India's serviceable pincodes",
  },
];

function WhySell() {
  return (
    <section className="bg-stone-50 px-6 py-14">
      <h2 className="mb-10 text-center text-[32px] font-extrabold text-stone-900">
        Why become a seller on Amazon.in?
      </h2>
      <div className="mx-auto max-w-4xl grid grid-cols-1 gap-5 sm:grid-cols-3">
        {WHY_CARDS.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <hr className="mb-4 border-2 border-[#007185]" />
            <h3 className="text-[16px] font-extrabold text-[#007185]">
              {card.title}
            </h3>
            <p className="mt-2 text-[13px] text-stone-700 leading-relaxed">
              {card.desc.split(card.highlight).map((part, i, arr) =>
                i < arr.length - 1 ? (
                  <span key={i}>
                    {part}
                    <strong>{card.highlight}</strong>
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <button className="rounded-full border-2 border-[#e77600] bg-white px-8 py-2.5 text-[14px] font-bold text-stone-900 hover:bg-[#febd69] transition-colors">
          Start Selling
        </button>
      </div>
    </section>
  );
}

// ─── Seller Testimonials ──────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    brand: "CRACK OF DAWN CRAFTS",
    quote: "From five members to fifteen, a little trust can go a long way.",
    name: "Sunehra Koshi",
    role: "Founder, Crack of Dawn Crafts",
    img: photo("female-founder-crafts", 200, 200),
    side: "left",
  },
  {
    brand: "GOODNESS PET FOOD",
    quote:
      "We went from sales of 10,000 rupees to 5 lakh in just two and a half years.",
    name: "Dheepakh Rajaram",
    role: "Founder, Goodness Pet Food",
    img: photo("male-founder-petfood", 200, 200),
    side: "right",
  },
];

function Testimonials() {
  return (
    <section className="bg-white px-6 py-14">
      <h2 className="mb-12 text-center text-[28px] font-extrabold text-stone-900">
        Here's what Amazon.in sellers are saying:
      </h2>
      <div className="mx-auto max-w-3xl space-y-14">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            className={`flex items-center gap-8 ${t.side === "right" ? "flex-row-reverse" : "flex-row"}`}
          >
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="h-[140px] w-[140px] overflow-hidden rounded-full border-8 border-[#febd69] bg-amber-100">
                <img
                  src={t.img}
                  alt={t.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            {/* Quote */}
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-stone-400">
                {t.brand}
              </p>
              <p className="text-[20px] font-light leading-snug text-stone-800 italic">
                "{t.quote}"
              </p>
              <p className="mt-3 text-[14px] font-bold text-stone-900">
                {t.name}
              </p>
              <p className="text-[12px] text-stone-500">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Start Selling CTA ────────────────────────────────────────────────────────
function StartSellingCTA() {
  return (
    <section className="bg-stone-50 px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-[52px] font-black leading-[1.1] text-stone-900">
          Start selling
          <br />
          today
        </h2>
        <p className="mt-3 text-[15px] text-stone-600">
          Put your products in front of crores of customers across India
        </p>
        <button className="mt-6 rounded-full border-2 border-[#e77600] bg-white px-8 py-3 text-[15px] font-bold text-stone-900 hover:bg-[#febd69] transition-colors">
          Start Selling
        </button>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SellPage() {
  return (
    <div className="font-sans">
      {/* ✅ GLOBAL NAVBAR */}
      <Navbar />

      {/* your sell page content */}
      <SellHeader />
      <Hero />
      <FeeDrop />
      <BigSavings />
      <ExtrabenefitsSection />
      <HowToSell />
      <WhySell />
      <Testimonials />
      <StartSellingCTA />
      <Footer />
    </div>
  );
}
