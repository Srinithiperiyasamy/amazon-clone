'use client';

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function formatRupees(value: number | null | undefined) {
  return typeof value === "number" ? `₹${value.toLocaleString("en-IN")}` : "";
}

export default function CartPage() {
  const { items, loading, updateQuantity, removeFromCart } = useCartStore();
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/ap/signin');
    }
  }, [user, authLoading, router]);

  const subtotal = items.reduce((sum, item) => sum + ((item.product.price || 0) * item.quantity), 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (authLoading || loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-[#eaeded] py-6 px-4">
          <div className="mx-auto max-w-6xl">
            <p>Loading cart...</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#eaeded] py-6 px-4 text-stone-950">
        <div className="mx-auto max-w-[1500px] grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6">
          {/* Left Column: Cart Items */}
          <section className="bg-white p-6 shadow-sm">
            <h1 className="text-[28px] text-stone-900 border-b border-stone-200 pb-2 mb-4">Shopping Cart</h1>
            {items.length === 0 ? (
              <p className="text-stone-600">Your Amazon Cart is empty.</p>
            ) : (
              <div className="space-y-4">
                <p className="text-right text-sm text-stone-600 mb-2">Price</p>
                {items.map((item) => (
                  <div key={item.id} className="border-t border-stone-200 pt-4 flex gap-4">
                    <div className="w-[180px] shrink-0">
                      <Link href={`/product/${item.product.slug}`}>
                        <img 
                          src={item.product.image} 
                          alt={item.product.label} 
                          className="w-full h-auto object-contain max-h-[180px]"
                        />
                      </Link>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <Link href={`/product/${item.product.slug}`} className="text-lg font-medium text-[#007185] hover:text-[#c7511f] hover:underline leading-snug max-w-[600px]">
                          {item.product.label}
                        </Link>
                        <p className="text-xl font-bold">{formatRupees(item.product.price)}</p>
                      </div>
                      <p className="text-xs text-[#007600] mt-1">In stock</p>
                      <p className="text-xs text-stone-600 mt-1">Eligible for FREE Shipping</p>
                      <img src="https://m.media-amazon.com/images/G/31/marketing/fba/fba-badge_18px-2x._CB485936079_.png" className="h-4 mt-1" alt="Fulfilled by Amazon" />
                      
                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center rounded-xl bg-[#f0f2f2] shadow-[0_2px_5px_rgba(15,17,17,0.15)] border border-stone-300 w-fit">
                           <button 
                             onClick={() => {
                               if (item.quantity > 1) updateQuantity(item.id, item.quantity - 1);
                               else removeFromCart(item.id);
                             }}
                             className="px-3 py-1 hover:bg-[#e3e6e6] rounded-l-xl text-lg font-bold"
                           >
                             {item.quantity === 1 ? '🗑️' : '−'}
                           </button>
                           <span className="px-3 py-1 bg-white border-x border-stone-300 font-bold w-[40px] text-center">
                             {item.quantity}
                           </span>
                           <button 
                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                             className="px-3 py-1 hover:bg-[#e3e6e6] rounded-r-xl text-lg font-bold"
                           >
                             +
                           </button>
                        </div>
                        <div className="w-[1px] h-4 bg-stone-300"></div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-sm text-[#007185] hover:underline"
                        >
                          Delete
                        </button>
                        <div className="w-[1px] h-4 bg-stone-300"></div>
                        <button className="text-sm text-[#007185] hover:underline">
                          Save for later
                        </button>
                        <div className="w-[1px] h-4 bg-stone-300"></div>
                        <button className="text-sm text-[#007185] hover:underline">
                          See more like this
                        </button>
                        <div className="w-[1px] h-4 bg-stone-300"></div>
                        <button className="text-sm text-[#007185] hover:underline">
                          Share
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {items.length > 0 && (
              <div className="mt-6 pt-4 border-t border-stone-200 text-right">
                <p className="text-lg">
                  Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''}): <span className="font-bold">{formatRupees(subtotal)}</span>
                </p>
              </div>
            )}
          </section>

          {/* Right Column: Proceed to Buy */}
          <aside>
            <div className="bg-white p-5 shadow-sm">
              <div className="flex gap-2 text-sm text-[#007600] mb-4">
                <div className="mt-0.5 w-4 h-4 rounded-full bg-[#007600] text-white flex items-center justify-center text-xs shrink-0">
                  ✓
                </div>
                <div>
                  <p>Your order is eligible for FREE Delivery.</p>
                  <p className="text-stone-600">Choose <span className="text-[#007185] hover:underline cursor-pointer">FREE Delivery</span> option at checkout.</p>
                </div>
              </div>
              
              <p className="text-lg mb-4">
                Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''}): <span className="font-bold">{formatRupees(subtotal)}</span>
              </p>
              
              <div className="flex items-center gap-2 mb-5">
                <input type="checkbox" id="gift" className="w-4 h-4" />
                <label htmlFor="gift" className="text-sm">This order contains a gift</label>
              </div>

              <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] rounded-full py-2 text-sm mb-4">
                Proceed to Buy
              </button>

              <div className="border border-stone-300 rounded p-3 text-sm cursor-pointer hover:bg-stone-50 flex justify-between items-center">
                <span>EMI Available</span>
                <span>▼</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
