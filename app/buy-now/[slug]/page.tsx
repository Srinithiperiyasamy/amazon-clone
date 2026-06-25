"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import BuyNowClient from "./BuyNowClient";

type ProductType = {
  id: string;
  label: string;
  slug: string;
  image: string;
  price: number | null;
  mrp: number | null;   
  sublabel: string | null;
};

export default function BuyNowPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;

    async function fetchProduct() {
      try {
        setLoading(true);
        setError(false);
        const res = await axios.get(`/api/products/${slug}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Failed to fetch product for buy-now:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-white text-stone-950 flex items-center justify-center">
          <p className="text-lg">Loading checkout details...</p>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-white text-stone-950 flex flex-col items-center justify-center p-6">
          <h1 className="text-2xl font-bold">Product Not Found</h1>
          <p className="mt-2 text-stone-600">The product you are trying to buy does not exist.</p>
          <Link href="/" className="mt-4 text-[#007185] hover:underline">
            Back to homepage
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return <BuyNowClient product={product} />;
}
