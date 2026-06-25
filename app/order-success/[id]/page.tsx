import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, PackageCheck } from "lucide-react";

export const dynamic = "force-dynamic";

type OrderItemType = {
  id: string;
  label: string;
  image: string;
  quantity: number;
  price: number;
};

type AddressType = {
  fullName: string;
  line1: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  mobile: string;
};

type OrderType = {
  id: string;
  items: OrderItemType[];
  address: AddressType;
  itemsTotal: number;
  deliveryFee: number;
  marketplaceFee: number;
  total: number;
  paymentMethod: string;
};

function formatRupees(value: number | null | undefined) {
  return typeof value === "number" ? `Rs. ${value.toLocaleString("en-IN")}` : "Rs. 0";
}

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) notFound();

  const order = (await res.json()) as OrderType;

  const firstItem = order.items[0];

  return (
    <main className="min-h-screen bg-[#f3f3f3] text-stone-950">
      <header className="flex h-[60px] items-center bg-[#131921] px-6 text-white">
        <Link href="/" className="flex flex-col items-center">
          <div className="flex items-baseline">
            <span className="text-[24px] font-bold leading-none tracking-tight">amazon</span>
            <span className="text-xs text-[#ccc]">.in</span>
          </div>
          <svg width="60" height="10" viewBox="0 0 58 10" className="-mt-0.5">
            <path d="M2 2 C 18 12, 40 12, 56 2" fill="none" stroke="#f90" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M52 0 L57 2 L53 6" fill="#f90" />
          </svg>
        </Link>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-8">
        <section className="border border-[#7fc87f] bg-white p-6">
          <div className="flex items-start gap-4">
            <CheckCircle2 size={42} className="shrink-0 text-[#007600]" />
            <div>
              <h1 className="text-2xl font-bold text-[#007600]">Order placed successfully</h1>
              <p className="mt-2 text-sm">
                Thank you. Your order has been confirmed and will be delivered to {order.address.fullName}.
              </p>
              <p className="mt-1 text-sm text-stone-600">Order ID: {order.id}</p>
            </div>
          </div>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_300px]">
          <section className="bg-white p-5">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <PackageCheck size={22} /> Arriving Sunday, 28 June
            </h2>
            {firstItem && (
              <div className="mt-5 flex gap-5">
                <img src={firstItem.image} alt={firstItem.label} className="h-28 w-28 object-contain" />
                <div>
                  <p className="font-medium">{firstItem.label}</p>
                  <p className="mt-1 text-sm">Quantity: {firstItem.quantity}</p>
                  <p className="mt-1 text-sm font-bold">{formatRupees(firstItem.price)}</p>
                </div>
              </div>
            )}
            <div className="mt-6 rounded border border-stone-200 bg-stone-50 p-4 text-sm">
              <p className="font-bold">Delivering to</p>
              <p>{order.address.line1}, {order.address.area}, {order.address.city}, {order.address.state}, {order.address.pincode}</p>
              <p>Phone: {order.address.mobile}</p>
            </div>
          </section>

          <aside className="bg-white p-5">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <div className="mt-4 space-y-2 text-sm">
              <SuccessSummaryRow label="Items:" value={formatRupees(order.itemsTotal)} />
              <SuccessSummaryRow label="Delivery:" value={formatRupees(order.deliveryFee)} />
              <SuccessSummaryRow label="Marketplace Fee:" value={formatRupees(order.marketplaceFee)} />
              <div className="border-t border-stone-300 pt-3 text-lg font-bold">
                <SuccessSummaryRow label="Order Total:" value={formatRupees(order.total)} />
              </div>
            </div>
            <p className="mt-4 text-sm">Payment: {order.paymentMethod}</p>
            <Link href="/orders" className="mt-5 block rounded-full bg-[#ffd814] py-2 text-center text-sm hover:bg-[#f7ca00]">
              View your orders
            </Link>
            <Link href="/" className="mt-3 block text-center text-sm text-[#007185] hover:underline">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

function SuccessSummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
