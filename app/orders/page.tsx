'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/navbar/Navbar';
import Footer from '@/components/footer/Footer';

function formatRupees(value: number | null | undefined) {
  return typeof value === 'number' ? `₹${value.toLocaleString('en-IN')}` : '₹0';
}

type OrderItem = {
  id: string;
  label: string;
  image: string;
  price: number;
  quantity: number;
};

type Address = {
  fullName: string;
  line1: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
};

type Order = {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
  address: Address;
};

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/ap/signin');
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    async function fetchOrders() {
      if (!user) return;
      try {
        const res = await axios.get('/api/orders');
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setLoading(false);
      }
    }
    
    if (user) {
      fetchOrders();
    }
  }, [user]);

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen flex-col bg-[#eaeded]">
        <Navbar />
        <main className="mx-auto flex w-full max-w-screen-lg flex-1 flex-col p-5">
          <h1 className="text-3xl border-b pb-1 border-gray-300 mb-5 font-normal">Your Orders</h1>
          <p>Loading orders...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#eaeded]">
      <Navbar />
      <main className="mx-auto flex w-full max-w-screen-lg flex-1 flex-col p-5">
        <div className="mb-5 flex items-center justify-between border-b border-gray-300 pb-1">
          <h1 className="text-3xl font-normal">Your Orders</h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white p-5 shadow-sm rounded-sm">
            <h2 className="text-lg font-bold">You have no orders.</h2>
            <p className="mt-2 text-sm text-gray-600">Check out our homepage for inspiration!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
                {/* Order Header */}
                <div className="flex items-start justify-between bg-[#f0f2f2] p-4 text-sm text-gray-600 sm:items-center">
                  <div className="flex flex-wrap gap-8">
                    <div>
                      <p className="font-semibold text-xs uppercase">Order Placed</p>
                      <p>{new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(order.createdAt))}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-xs uppercase">Total</p>
                      <p>{formatRupees(order.total)}</p>
                    </div>
                    <div className="group relative">
                      <p className="font-semibold text-xs uppercase cursor-pointer hover:underline text-[#007185]">Ship To {order.address.fullName}</p>
                      {/* Address Dropdown/Tooltip on Hover */}
                      <div className="absolute left-0 top-full z-10 mt-2 hidden w-64 rounded-md border border-gray-200 bg-white p-3 shadow-lg group-hover:block">
                        <p className="font-bold text-gray-900">{order.address.fullName}</p>
                        <p className="text-xs text-gray-800">{order.address.line1}</p>
                        <p className="text-xs text-gray-800">{order.address.area}</p>
                        <p className="text-xs text-gray-800">{order.address.city}, {order.address.state} {order.address.pincode}</p>
                        <p className="text-xs text-gray-800">{order.address.country}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex flex-col">
                    <span className="text-xs">Order # {order.id.toUpperCase()}</span>
                    <a href="#" className="text-[#007185] hover:underline text-sm font-medium mt-1">View order details</a>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-5">
                  <h3 className="mb-4 text-lg font-bold text-gray-900">{order.status}</h3>
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <img src={item.image} alt={item.label} className="h-20 w-20 object-contain" />
                        <div className="flex-1">
                          <p className="font-medium text-[#007185] hover:underline cursor-pointer line-clamp-2">
                            {item.label}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">Return window closed on {new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(new Date(order.createdAt).getTime() + 7 * 24 * 60 * 60 * 1000))}</p>
                          <p className="mt-1 text-sm font-bold">{formatRupees(item.price)}</p>
                          <p className="mt-1 text-xs text-gray-600">Qty: {item.quantity}</p>
                        </div>
                        <div className="flex flex-col gap-2 min-w-[150px]">
                          <button className="rounded-full bg-[#ffd814] px-4 py-1.5 text-sm hover:bg-[#f7ca00] border border-[#fcd200] shadow-sm">
                            Buy it again
                          </button>
                          <button className="rounded-full bg-white px-4 py-1.5 text-sm hover:bg-gray-50 border border-gray-300 shadow-sm">
                            View your item
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
