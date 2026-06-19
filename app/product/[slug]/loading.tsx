import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

export default function Loading() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-8 md:grid-cols-[minmax(280px,420px)_1fr]">
          <div className="min-h-[360px] border border-stone-200 bg-stone-100" />
          <div className="py-2">
            <div className="mb-4 h-4 w-28 rounded bg-stone-100" />
            <div className="h-8 w-3/4 rounded bg-stone-100" />
            <div className="mt-3 h-4 w-full rounded bg-stone-100" />
            <div className="mt-2 h-4 w-2/3 rounded bg-stone-100" />
            <div className="mt-6 h-10 w-40 rounded bg-stone-100" />
            <div className="mt-8 h-28 max-w-sm rounded border border-stone-200 bg-stone-50" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
