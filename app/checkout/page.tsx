'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ChevronDown, Info, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useCartStore } from '@/store/cartStore';

type CheckoutStep = 'address' | 'payment';

type AddressForm = {
  fullName: string;
  mobile: string;
  pincode: string;
  line1: string;
  area: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  isDefault: boolean;
};

const initialAddress: AddressForm = {
  fullName: '',
  mobile: '',
  pincode: '',
  line1: '',
  area: '',
  landmark: '',
  city: '',
  state: '',
  country: 'India',
  isDefault: false,
};

function formatRupees(value: number | null | undefined) {
  return typeof value === 'number' ? `₹${value.toLocaleString('en-IN')}` : '₹0';
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { items, loading, fetchCart, clearCart } = useCartStore();
  const [step, setStep] = useState<CheckoutStep>('address');
  const [address, setAddress] = useState<AddressForm>(initialAddress);
  const [placing, setPlacing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery/Pay on Delivery');

  useEffect(() => {
    if (!authLoading && !user) router.push('/ap/signin');
  }, [authLoading, user, router]);

  useEffect(() => {
    if (user) fetchCart();
  }, [user, fetchCart]);

  const itemsTotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.product.price ?? 0) * item.quantity, 0),
    [items],
  );
  const deliveryFee = 0;
  const marketplaceFee = items.length > 0 ? 5 : 0;
  const total = itemsTotal + deliveryFee + marketplaceFee;

  const firstItem = items[0];
  const addressReady = Boolean(
    address.fullName && address.mobile && address.pincode && address.line1 && address.area && address.city && address.state,
  );

  const updateAddress = (field: keyof AddressForm, value: string | boolean) => {
    setAddress((current) => ({ ...current, [field]: value }));
  };

  const handleAddressContinue = () => {
    if (!addressReady) {
      toast.error('Please complete the delivery address');
      return;
    }
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const placeOrder = async () => {
    setPlacing(true);
    try {
      const res = await axios.post('/api/orders', { address, paymentMethod });
      clearCart();
      toast.success('Order placed');
      router.push(`/orders?placed=${res.data.id}`);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        router.push('/ap/signin');
        return;
      }
      toast.error(axios.isAxiosError(error) ? error.response?.data?.error ?? 'Failed to place order' : 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-[#f3f3f3] text-stone-950">
        <CheckoutHeader />
        <div className="mx-auto max-w-[1500px] px-10 py-8">Loading checkout...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f3f3] text-stone-950">
      <CheckoutHeader />
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-8 px-10 py-4 lg:grid-cols-[1fr_480px]">
        <div className="space-y-5">
          <section className="bg-white px-5 py-5">
            {step === 'address' ? (
              <>
                <h1 className="text-xl font-bold">Add delivery address</h1>
                <p className="text-sm">Enter your address to see delivery options</p>
                <div className="mt-5 max-w-xl rounded border border-stone-300 bg-white p-5 shadow-sm">
                  <h2 className="mb-4 text-lg font-bold">Enter a new delivery address</h2>
                  <div className="mb-4 rounded border border-[#00a8cc] bg-[#f7fdff] p-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span>Save time. Autofill your current location.</span>
                      <button type="button" className="rounded-full border border-stone-500 px-3 py-1 text-xs">Autofill</button>
                    </div>
                  </div>
                  <AddressInput label="Country/Region" value={address.country} onChange={(value) => updateAddress('country', value)} />
                  <AddressInput label="Full name (First and Last name)" value={address.fullName} onChange={(value) => updateAddress('fullName', value)} />
                  <AddressInput label="Mobile number" value={address.mobile} onChange={(value) => updateAddress('mobile', value)} />
                  <p className="-mt-2 mb-2 text-[11px] text-stone-600">May be used to assist delivery</p>
                  <AddressInput label="Pincode" value={address.pincode} onChange={(value) => updateAddress('pincode', value)} />
                  <AddressInput label="Flat, House no., Building, Company, Apartment" value={address.line1} onChange={(value) => updateAddress('line1', value)} />
                  <AddressInput label="Area, Street, Sector, Village" value={address.area} onChange={(value) => updateAddress('area', value)} />
                  <AddressInput label="Landmark" value={address.landmark} onChange={(value) => updateAddress('landmark', value)} placeholder="E.g. near apollo hospital" />
                  <div className="grid grid-cols-2 gap-3">
                    <AddressInput label="Town/City" value={address.city} onChange={(value) => updateAddress('city', value)} />
                    <AddressInput label="State" value={address.state} onChange={(value) => updateAddress('state', value)} />
                  </div>
                  <label className="mt-2 flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={address.isDefault}
                      onChange={(event) => updateAddress('isDefault', event.target.checked)}
                    />
                    Make this my default address
                  </label>
                  <p className="mt-4 text-xs font-bold">Delivery instructions (optional)</p>
                  <p className="text-[11px] text-[#007185]">Add preferences, notes, access codes and more</p>
                  <button
                    type="button"
                    onClick={handleAddressContinue}
                    className="mt-5 rounded-full bg-[#ffd814] px-5 py-2 text-sm hover:bg-[#f7ca00]"
                  >
                    Use this address
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-xl font-bold">Delivering to {address.fullName}</h1>
                  <p className="mt-1 max-w-3xl text-sm">
                    {address.line1}, {address.area}, {address.city}, {address.state}, {address.pincode}, {address.country}
                  </p>
                  <button type="button" className="mt-3 text-sm text-[#007185] hover:underline">Add delivery instructions</button>
                </div>
                <button type="button" onClick={() => setStep('address')} className="text-sm text-[#007185] hover:underline">Change</button>
              </div>
            )}
          </section>

          <section className="bg-white px-5 py-5">
            <h2 className="text-xl font-bold">Payment method</h2>
            {step === 'payment' && (
              <div className="mt-6 max-w-5xl rounded-lg border border-stone-300 p-5">
                <h3 className="text-lg font-bold">Your available balance</h3>
                <div className="mt-3 border-t border-stone-300 pt-4">
                  <label className="flex items-center gap-3 text-sm font-bold">
                    <input type="radio" disabled />
                    Amazon Pay Balance ₹0.00 Unavailable
                  </label>
                  <p className="ml-7 mt-2 flex items-center gap-2 text-xs">
                    <Info size={17} className="rounded-full bg-[#1f73c9] p-0.5 text-white" />
                    Insufficient balance. <span className="text-[#007185]">Add money &amp; get rewarded</span>
                  </p>
                  <div className="ml-3 mt-8 flex items-center gap-3">
                    <span className="text-3xl text-stone-300">+</span>
                    <input className="w-64 rounded border border-stone-400 px-3 py-2 text-sm" placeholder="Enter Code" />
                    <button type="button" className="rounded-full border border-stone-500 px-5 py-2 text-sm">Apply</button>
                  </div>
                </div>

                <h3 className="mt-6 border-t border-stone-300 pt-5 text-lg font-bold">Another payment method</h3>
                <PaymentOption label="Credit or debit card" value="Credit or debit card" current={paymentMethod} onChange={setPaymentMethod}>
                  <p className="mt-2 text-xs text-stone-600">Visa, Mastercard, RuPay and more</p>
                </PaymentOption>
                <PaymentOption label="Net Banking" value="Net Banking" current={paymentMethod} onChange={setPaymentMethod}>
                  <button type="button" className="mt-2 flex items-center rounded border border-stone-500 px-3 py-2 text-sm">
                    Choose an Option <ChevronDown size={16} />
                  </button>
                </PaymentOption>
                <PaymentOption label="Scan and Pay with UPI" value="Scan and Pay with UPI" current={paymentMethod} onChange={setPaymentMethod}>
                  <p className="mt-2 text-xs text-stone-600">You will need to scan the QR code on the payment page to complete the payment.</p>
                </PaymentOption>
                <PaymentOption label="EMI" value="EMI" current={paymentMethod} onChange={setPaymentMethod} />
                <PaymentOption label="Cash on Delivery/Pay on Delivery" value="Cash on Delivery/Pay on Delivery" current={paymentMethod} onChange={setPaymentMethod}>
                  <p className="text-sm">Cash, UPI and Cards accepted. <span className="text-[#007185]">Know more.</span></p>
                  <p className="mt-1 flex items-center gap-2 text-xs text-stone-700">
                    <Info size={17} className="rounded-full bg-[#1f73c9] p-0.5 text-white" />
                    A convenience fee of ₹17 will apply.
                  </p>
                </PaymentOption>
              </div>
            )}
            {step === 'payment' && (
              <button
                type="button"
                disabled={placing || items.length === 0}
                onClick={placeOrder}
                className="mt-8 rounded-full bg-[#ffd814] px-6 py-2 text-sm hover:bg-[#f7ca00] disabled:opacity-60"
              >
                {placing ? 'Placing order...' : 'Place your order'}
              </button>
            )}
          </section>

          <section className="bg-white px-5 py-5">
            <h2 className="text-xl font-bold">Review items and shipping</h2>
            {firstItem ? (
              <div className="mt-4 flex gap-7">
                <img src={firstItem.product.image} alt={firstItem.product.label} className="h-36 w-36 object-contain" />
                <div>
                  <p className="max-w-4xl text-sm">{firstItem.product.label}</p>
                  {items.length > 1 && <p className="mt-2 text-sm text-stone-600">+ {items.length - 1} more item{items.length > 2 ? 's' : ''}</p>}
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm">Your basket is empty.</p>
            )}
          </section>

          <section className="bg-white px-5 py-5 text-xs">
            <p>Need help? Check our <span className="text-[#007185]">help pages</span> or <span className="text-[#007185]">contact us 24x7</span></p>
            <p className="mt-3 max-w-5xl">
              When your order is placed, we'll send you an e-mail message acknowledging receipt of your order. Your contract to purchase an item will not be complete until we receive your electronic payment and dispatch your item.
            </p>
            <button type="button" onClick={() => router.push('/cart')} className="mt-3 text-[#007185] hover:underline">Back to cart</button>
          </section>
        </div>

        <aside className="lg:sticky lg:top-4 lg:h-fit">
          <div className="bg-white p-5">
            <button
              type="button"
              disabled={step === 'address' ? !addressReady : placing || items.length === 0}
              onClick={step === 'address' ? handleAddressContinue : placeOrder}
              className="w-full rounded-full bg-[#ffd814] py-2 text-sm hover:bg-[#f7ca00] disabled:opacity-60"
            >
              {step === 'address' ? 'Deliver to this address' : placing ? 'Placing order...' : 'Place your order'}
            </button>
            <div className="mt-5 border-t border-stone-300 pt-5 text-sm">
              <SummaryRow label="Items:" value={items.length ? formatRupees(itemsTotal) : '--'} />
              <SummaryRow label="Delivery:" value={items.length ? formatRupees(deliveryFee) : '--'} />
              <SummaryRow label="Marketplace Fee" value={items.length ? formatRupees(marketplaceFee) : '--'} link />
              <div className="mt-2 flex items-center justify-between text-xl font-bold">
                <span>Order Total:</span>
                <span>{items.length ? formatRupees(total) : '--'}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

function CheckoutHeader() {
  return (
    <header className="flex h-[60px] items-center justify-between bg-[#131921] px-5 text-white">
      <button type="button" className="flex flex-col items-center" onClick={() => window.location.assign('/')}>
        <div className="flex items-baseline">
          <span className="text-[24px] font-bold leading-none tracking-tight">amazon</span>
          <span className="text-xs text-[#ccc]">.in</span>
        </div>
        <svg width="60" height="10" viewBox="0 0 58 10" className="-mt-0.5">
          <path d="M2 2 C 18 12, 40 12, 56 2" fill="none" stroke="#f90" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M52 0 L57 2 L53 6" fill="#f90" />
        </svg>
      </button>
      <div className="flex items-center text-3xl font-medium">
        Secure checkout <ChevronDown size={24} />
      </div>
      <button type="button" onClick={() => window.location.assign('/cart')} className="flex items-center gap-1 text-sm font-bold">
        <ShoppingCart size={32} /> Cart
      </button>
    </header>
  );
}

function AddressInput({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="mb-3 block text-xs font-bold">
      {label}
      <input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 block w-full rounded border border-stone-500 px-2 py-1.5 text-sm font-normal outline-[#007185]"
      />
    </label>
  );
}

function PaymentOption({
  label,
  value,
  current,
  onChange,
  children,
}: {
  label: string;
  value: string;
  current: string;
  onChange: (value: string) => void;
  children?: React.ReactNode;
}) {
  const selected = current === value;
  return (
    <label className={`mt-5 block rounded-md border p-4 ${selected ? 'border-[#ffcc80] bg-[#fff8f0]' : 'border-transparent'}`}>
      <span className="flex items-start gap-3">
        <input
          type="radio"
          checked={selected}
          onChange={() => onChange(value)}
          className="mt-1"
        />
        <span>
          <span className="font-bold">{label}</span>
          {children}
        </span>
      </span>
    </label>
  );
}

function SummaryRow({ label, value, link = false }: { label: string; value: string; link?: boolean }) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <span className={link ? 'text-[#007185]' : ''}>{label}</span>
      <span>{value}</span>
    </div>
  );
}
