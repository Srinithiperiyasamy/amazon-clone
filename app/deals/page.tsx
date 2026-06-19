import { Suspense } from "react";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import DealsContent from "./DealsContent";

export default function DealsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <Suspense fallback={<div className="px-6 py-10 text-sm text-[#565959]">Loading deals…</div>}>
          <DealsContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}