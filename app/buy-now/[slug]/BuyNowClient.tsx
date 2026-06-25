"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ChevronDown,
  CreditCard,
  Info,
  LockKeyhole,
  ShieldCheck,
  ShoppingCart,
  X,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

type Product = {
  id: string;
  label: string;
  slug: string;
  image: string;
  price: number | null;
  mrp: number | null;
  sublabel: string | null;
};

type Address = {
  id: string;
  fullName: string;
  mobile: string;
  pincode: string;
  line1: string;
  area: string;
  landmark: string | null;
  city: string;
  state: string;
  country: string;
  isDefault: boolean;
};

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
  fullName: "",
  mobile: "",
  pincode: "",
  line1: "",
  area: "",
  landmark: "",
  city: "",
  state: "",
  country: "India",
  isDefault: false,
};

function formatRupees(value: number | null | undefined) {
  return typeof value === "number" ? `Rs. ${value.toLocaleString("en-IN")}` : "Rs. 0";
}

function addressLine(address: Address) {
  return `${address.line1}, ${address.area}, ${address.city}, ${address.state}, ${address.pincode}, ${address.country}`;
}

export default function BuyNowClient({ product }: { product: Product }) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [addressForm, setAddressForm] = useState<AddressForm>(initialAddress);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [step, setStep] = useState<"address" | "payment">("address");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [placing, setPlacing] = useState(false);

  const itemPrice = product.price ?? 0;
  const itemsTotal = itemPrice * quantity;
  const deliveryFee = 40;
  const marketplaceFee = itemsTotal > 0 ? 5 : 0;
  const freeDeliveryDiscount = deliveryFee;
  const total = itemsTotal + deliveryFee + marketplaceFee - freeDeliveryDiscount;
  const savings = useMemo(() => {
    if (!product.mrp || !product.price || product.mrp <= product.price) return freeDeliveryDiscount;
    return (product.mrp - product.price) * quantity + freeDeliveryDiscount;
  }, [freeDeliveryDiscount, product.mrp, product.price, quantity]);

  const selectedAddress = addresses.find((address) => address.id === selectedAddressId);
  const addressReady = Boolean(
    addressForm.fullName &&
      addressForm.mobile &&
      addressForm.pincode &&
      addressForm.line1 &&
      addressForm.area &&
      addressForm.city &&
      addressForm.state,
  );

  useEffect(() => {
    if (!authLoading && !user) {
      router.push(`/ap/signin?redirect=/buy-now/${product.slug}`);
    }
  }, [authLoading, product.slug, router, user]);

  useEffect(() => {
    if (!user) return;

    setAddressesLoading(true);
    axios
      .get<Address[]>("/api/addresses")
      .then((res) => {
        setAddresses(res.data);
        const defaultAddress = res.data.find((address) => address.isDefault) ?? res.data[0];
        if (defaultAddress) setSelectedAddressId(defaultAddress.id);
        if (res.data.length === 0) setAddressModalOpen(true);
      })
      .catch(() => toast.error("Failed to load saved addresses"))
      .finally(() => setAddressesLoading(false));
  }, [user]);

  const updateAddress = (field: keyof AddressForm, value: string | boolean) => {
    setAddressForm((current) => ({ ...current, [field]: value }));
  };

  const saveAndUseAddress = async () => {
    if (!user) {
      router.push(`/ap/signin?redirect=/buy-now/${product.slug}`);
      return;
    }

    if (!addressReady) {
      toast.error("Please complete the delivery address");
      return;
    }

    setSavingAddress(true);
    try {
      const res = await axios.post<Address>("/api/addresses", addressForm);
      const savedAddress = res.data;
      setAddresses((current) => [savedAddress, ...current.filter((address) => address.id !== savedAddress.id)]);
      setSelectedAddressId(savedAddress.id);
      setAddressForm(initialAddress);
      setAddressModalOpen(false);
      setStep("payment");
      toast.success("Address saved");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        router.push(`/ap/signin?redirect=/buy-now/${product.slug}`);
        return;
      }
      toast.error(
        axios.isAxiosError(error)
          ? error.response?.data?.error ?? "Failed to save address"
          : "Failed to save address",
      );
    } finally {
      setSavingAddress(false);
    }
  };

  const useSelectedAddress = () => {
    if (!selectedAddressId) {
      toast.error("Select or add a delivery address");
      return;
    }

    setStep("payment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const placeOrder = async () => {
    if (!selectedAddressId) {
      toast.error("Select a delivery address");
      setStep("address");
      return;
    }

    if (!paymentMethod) {
      toast.error("Choose a payment method");
      return;
    }

    setPlacing(true);
    try {
      const res = await axios.post("/api/orders/buy-now", {
        productId: product.id,
        quantity,
        addressId: selectedAddressId,
        paymentMethod,
      });
      toast.success("Order placed successfully");
      router.push(`/order-success/${res.data.id}`);
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        router.push(`/ap/signin?redirect=/buy-now/${product.slug}`);
        return;
      }
      toast.error(
        axios.isAxiosError(error)
          ? error.response?.data?.error ?? "Failed to place order"
          : "Failed to place order",
      );
    } finally {
      setPlacing(false);
    }
  };

  if (authLoading || addressesLoading) {
    return (
      <main className="min-h-screen bg-[#f3f3f3]">
        <CheckoutHeader />
        <div className="mx-auto max-w-[1500px] px-8 py-8">Loading secure checkout...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f3f3] text-stone-950">
      <CheckoutHeader />

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-8 px-4 py-5 lg:grid-cols-[1fr_380px] lg:px-10">
        <div className="space-y-5">
          <section className="bg-white p-5">
            {step === "address" ? (
              <>
                <h1 className="text-xl font-bold">Select a delivery address</h1>
                <div className="mt-5 border-t border-stone-300 pt-5">
                  <h2 className="text-xl font-bold">Delivery addresses ({addresses.length})</h2>

                  <div className="mt-5 space-y-4">
                    {addresses.map((address) => (
                      <label key={address.id} className="flex cursor-pointer items-start gap-3 text-sm">
                        <input
                          type="radio"
                          name="address"
                          checked={selectedAddressId === address.id}
                          onChange={() => setSelectedAddressId(address.id)}
                          className="mt-1 h-4 w-4 accent-[#007185]"
                        />
                        <span>
                          <span className="block font-bold">{address.fullName}</span>
                          <span>{addressLine(address)}</span>
                          <span className="block">Phone number: {address.mobile}</span>
                          <span className="mt-1 block text-[#007185]">Edit address | Add delivery instructions</span>
                        </span>
                      </label>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setAddressModalOpen(true)}
                    className="mt-5 text-sm text-[#007185] hover:text-[#c7511f] hover:underline"
                  >
                    Add a new delivery address
                  </button>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={useSelectedAddress}
                      className="rounded-full bg-[#ffd814] px-5 py-2 text-sm hover:bg-[#f7ca00]"
                    >
                      Deliver to this address
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-xl font-bold">Delivering to {selectedAddress?.fullName}</h1>
                  {selectedAddress && <p className="mt-1 text-sm">{addressLine(selectedAddress)}</p>}
                  <button type="button" className="mt-3 text-sm text-[#007185] hover:underline">
                    Add delivery instructions
                  </button>
                </div>
                <button type="button" onClick={() => setStep("address")} className="text-sm text-[#007185] hover:underline">
                  Change
                </button>
              </div>
            )}
          </section>

          <section className="bg-white p-5">
            <h2 className="text-xl font-bold">Payment method</h2>
            {step === "payment" ? (
              <PaymentPanel
                paymentMethod={paymentMethod}
                placing={placing}
                onPaymentMethodChange={setPaymentMethod}
                onUsePaymentMethod={placeOrder}
              />
            ) : (
              <p className="mt-3 text-sm text-stone-600">Choose payment after you select a delivery address.</p>
            )}
          </section>

          <section className="bg-white p-5">
            <h2 className="text-xl font-bold">Review items and shipping</h2>
            <div className="mt-4 flex flex-col gap-5 border-t border-stone-200 pt-4 sm:flex-row">
              <div className="flex h-36 w-36 shrink-0 items-center justify-center bg-stone-50">
                <img src={product.image} alt={product.label} className="max-h-32 max-w-32 object-contain" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{product.label}</p>
                {product.sublabel && <p className="mt-1 text-sm text-stone-600">{product.sublabel}</p>}
                <p className="mt-2 text-sm text-[#007600]">In stock</p>
                <p className="mt-1 text-sm font-bold">FREE delivery by Sunday, 28 June</p>
                <label className="mt-3 inline-flex items-center gap-2 text-sm">
                  Quantity:
                  <select
                    value={quantity}
                    onChange={(event) => setQuantity(Number(event.target.value))}
                    className="rounded border border-stone-400 px-2 py-1"
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="text-right font-bold">{formatRupees(product.price)}</div>
            </div>
          </section>

          <section className="bg-white p-5 text-xs">
            <p>Need help? Check our <span className="text-[#007185]">help pages</span> or <span className="text-[#007185]">contact us 24x7</span></p>
            <p className="mt-3 max-w-5xl">When your order is placed, we will send you an e-mail message acknowledging receipt of your order.</p>
          </section>
        </div>

        <OrderSummary
          deliveryFee={deliveryFee}
          freeDeliveryDiscount={freeDeliveryDiscount}
          itemsTotal={itemsTotal}
          marketplaceFee={marketplaceFee}
          paymentMethod={paymentMethod}
          placing={placing}
          quantity={quantity}
          savings={savings}
          step={step}
          total={total}
          onAddressContinue={useSelectedAddress}
          onUsePaymentMethod={placeOrder}
        />
      </div>

      {addressModalOpen && (
        <AddressModal
          addressForm={addressForm}
          savingAddress={savingAddress}
          onClose={() => setAddressModalOpen(false)}
          onSave={saveAndUseAddress}
          onUpdate={updateAddress}
        />
      )}
    </main>
  );
}

function PaymentPanel({
  paymentMethod,
  placing,
  onPaymentMethodChange,
  onUsePaymentMethod,
}: {
  paymentMethod: string;
  placing: boolean;
  onPaymentMethodChange: (value: string) => void;
  onUsePaymentMethod: () => void;
}) {
  return (
    <div className="mt-6 max-w-5xl rounded-lg border border-stone-300 p-5">
      <h3 className="text-lg font-bold">Your available balance</h3>
      <div className="mt-3 border-t border-stone-300 pt-4">
        <label className="flex items-center gap-3 text-sm font-bold">
          <input type="radio" disabled />
          Amazon Pay Balance Rs. 0.00 Unavailable
        </label>
        <p className="ml-7 mt-2 flex items-center gap-2 text-xs">
          <Info size={17} className="rounded-full bg-[#1f73c9] p-0.5 text-white" />
          Insufficient balance. <span className="text-[#007185]">Add money & get rewarded</span>
        </p>
        <div className="ml-3 mt-8 flex items-center gap-3">
          <span className="text-3xl text-stone-300">+</span>
          <input className="w-64 rounded border border-stone-400 px-3 py-2 text-sm" placeholder="Enter Code" />
          <button type="button" className="rounded-full border border-stone-500 px-5 py-2 text-sm">Apply</button>
        </div>
      </div>

      <h3 className="mt-6 border-t border-stone-300 pt-5 text-lg font-bold">Another payment method</h3>
      <PaymentOption label="Credit or debit card" value="Credit or debit card" current={paymentMethod} onChange={onPaymentMethodChange}>
        <div className="mt-3 flex items-center gap-2 text-xs text-stone-600">
          <CreditCard size={18} />
          Visa, Mastercard, RuPay and more
        </div>
      </PaymentOption>
      <PaymentOption label="Net Banking" value="Net Banking" current={paymentMethod} onChange={onPaymentMethodChange}>
        <button type="button" className="mt-2 flex items-center rounded border border-stone-500 px-3 py-2 text-sm">
          Choose an Option <ChevronDown size={16} />
        </button>
      </PaymentOption>
      <PaymentOption label="Scan and Pay with UPI" value="Scan and Pay with UPI" current={paymentMethod} onChange={onPaymentMethodChange}>
        <p className="mt-2 text-xs text-stone-600">You will need to scan the QR code on the payment page to complete the payment.</p>
      </PaymentOption>
      <PaymentOption label="EMI Unavailable" value="EMI" current={paymentMethod} onChange={onPaymentMethodChange} disabled>
        <p className="mt-1 text-xs text-[#007185]">Why?</p>
      </PaymentOption>
      <PaymentOption label="Cash on Delivery/Pay on Delivery" value="Cash on Delivery/Pay on Delivery" current={paymentMethod} onChange={onPaymentMethodChange}>
        <p className="mt-1 text-sm">Cash, UPI and Cards accepted. <span className="text-[#007185]">Know more.</span></p>
      </PaymentOption>

      <button
        type="button"
        disabled={!paymentMethod || placing}
        onClick={onUsePaymentMethod}
        className="mt-8 rounded-full bg-[#ffd814] px-6 py-2 text-sm hover:bg-[#f7ca00] disabled:cursor-not-allowed disabled:bg-[#fff4bf] disabled:text-stone-500"
      >
        {placing ? "Placing order..." : "Use this payment method"}
      </button>
    </div>
  );
}

function OrderSummary({
  deliveryFee,
  freeDeliveryDiscount,
  itemsTotal,
  marketplaceFee,
  paymentMethod,
  placing,
  quantity,
  savings,
  step,
  total,
  onAddressContinue,
  onUsePaymentMethod,
}: {
  deliveryFee: number;
  freeDeliveryDiscount: number;
  itemsTotal: number;
  marketplaceFee: number;
  paymentMethod: string;
  placing: boolean;
  quantity: number;
  savings: number;
  step: "address" | "payment";
  total: number;
  onAddressContinue: () => void;
  onUsePaymentMethod: () => void;
}) {
  return (
    <aside className="lg:sticky lg:top-4 lg:h-fit">
      <div className="bg-white p-5 shadow-sm">
        <button
          type="button"
          disabled={placing || (step === "payment" && !paymentMethod)}
          onClick={step === "address" ? onAddressContinue : onUsePaymentMethod}
          className="w-full rounded-full bg-[#ffd814] py-2 text-sm hover:bg-[#f7ca00] disabled:cursor-not-allowed disabled:bg-[#fff4bf] disabled:text-stone-500"
        >
          {step === "address"
            ? "Deliver to this address"
            : placing
              ? "Placing order..."
              : "Use this payment method"}
        </button>
        <p className="mt-3 flex items-center justify-center gap-1 text-xs text-stone-600">
          <LockKeyhole size={13} /> Secure transaction
        </p>
        <div className="mt-5 border-t border-stone-300 pt-4 text-sm">
          <SummaryRow label={`Items (${quantity}):`} value={formatRupees(itemsTotal)} />
          <SummaryRow label="Delivery:" value={formatRupees(deliveryFee)} />
          <SummaryRow label="Marketplace Fee" value={formatRupees(marketplaceFee)} link />
          <SummaryRow label="FREE Delivery" value={`-${formatRupees(freeDeliveryDiscount)}`} green />
          <div className="mt-3 flex items-center justify-between text-xl font-bold">
            <span>Order Total:</span>
            <span>{formatRupees(total)}</span>
          </div>
          {savings > 0 && <p className="mt-3 text-sm text-[#007600]">Your savings: {formatRupees(savings)}</p>}
        </div>
        <div className="mt-5 rounded border border-stone-200 bg-stone-50 p-3 text-xs text-stone-700">
          <p className="flex items-start gap-2">
            <ShieldCheck size={16} className="shrink-0 text-[#007600]" />
            Eligible for secure payment, easy replacement, and Amazon delivered checkout.
          </p>
        </div>
      </div>
    </aside>
  );
}

function AddressModal({
  addressForm,
  savingAddress,
  onClose,
  onSave,
  onUpdate,
}: {
  addressForm: AddressForm;
  savingAddress: boolean;
  onClose: () => void;
  onSave: () => void;
  onUpdate: (field: keyof AddressForm, value: string | boolean) => void;
}) {
  return (
    <div className="fixed inset-0 z-[10000] overflow-y-auto bg-black/45 px-4 py-8">
      <div className="mx-auto w-full max-w-[616px] rounded-xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 className="text-xl font-bold">Enter a new delivery address</h2>
          <button type="button" onClick={onClose} aria-label="Close address form">
            <X size={22} />
          </button>
        </div>
        <div className="px-9 py-5">
          <AddressInput label="Country/Region" value={addressForm.country} onChange={(value) => onUpdate("country", value)} />
          <AddressInput label="Full name (First and Last name)" value={addressForm.fullName} onChange={(value) => onUpdate("fullName", value)} />
          <AddressInput label="Mobile number" value={addressForm.mobile} onChange={(value) => onUpdate("mobile", value)} />
          <p className="-mt-2 mb-4 text-xs text-stone-600">May be used to assist delivery</p>
          <AddressInput label="Pincode" value={addressForm.pincode} onChange={(value) => onUpdate("pincode", value)} />
          <AddressInput label="Flat, House no., Building, Company, Apartment" value={addressForm.line1} onChange={(value) => onUpdate("line1", value)} />
          <AddressInput label="Area, Street, Sector, Village" value={addressForm.area} onChange={(value) => onUpdate("area", value)} />
          <AddressInput label="Landmark" value={addressForm.landmark} onChange={(value) => onUpdate("landmark", value)} placeholder="E.g. near apollo hospital" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <AddressInput label="Town/City" value={addressForm.city} onChange={(value) => onUpdate("city", value)} />
            <label className="mb-3 block text-sm font-bold">
              State
              <select
                value={addressForm.state}
                onChange={(event) => onUpdate("state", event.target.value)}
                className="mt-1 block w-full rounded border border-stone-500 px-2 py-2 text-sm font-normal outline-[#007185]"
              >
                <option value="">Choose state</option>
                <option value="TAMIL NADU">TAMIL NADU</option>
                <option value="KERALA">KERALA</option>
                <option value="KARNATAKA">KARNATAKA</option>
                <option value="MAHARASHTRA">MAHARASHTRA</option>
                <option value="DELHI">DELHI</option>
              </select>
            </label>
          </div>
          <label className="mt-2 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={addressForm.isDefault}
              onChange={(event) => onUpdate("isDefault", event.target.checked)}
            />
            Make this my default address
          </label>
          <div className="mt-6">
            <p className="font-bold">Delivery instructions (optional)</p>
            <button type="button" className="mt-1 flex items-center gap-1 text-sm text-[#007185]">
              Add preferences, notes, access codes and more <ChevronDown size={16} />
            </button>
          </div>
          <button
            type="button"
            disabled={savingAddress}
            onClick={onSave}
            className="mt-8 rounded-full bg-[#ffd814] px-6 py-2 text-sm hover:bg-[#f7ca00] disabled:opacity-60"
          >
            {savingAddress ? "Saving..." : "Use this address"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckoutHeader() {
  return (
    <header className="flex h-[60px] items-center justify-between bg-[#131921] px-5 text-white">
      <button type="button" className="flex flex-col items-center" onClick={() => window.location.assign("/")}>
        <div className="flex items-baseline">
          <span className="text-[24px] font-bold leading-none tracking-tight">amazon</span>
          <span className="text-xs text-[#ccc]">.in</span>
        </div>
        <svg width="60" height="10" viewBox="0 0 58 10" className="-mt-0.5">
          <path d="M2 2 C 18 12, 40 12, 56 2" fill="none" stroke="#f90" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M52 0 L57 2 L53 6" fill="#f90" />
        </svg>
      </button>
      <div className="text-xl font-medium sm:text-3xl">Secure checkout</div>
      <button type="button" onClick={() => window.location.assign("/cart")} className="flex items-center gap-1 text-sm font-bold">
        <ShoppingCart size={30} /> Cart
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
    <label className="mb-4 block text-sm font-bold">
      {label}
      <input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 block w-full rounded border border-stone-500 px-2 py-2 text-sm font-normal outline-[#007185]"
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
  disabled = false,
}: {
  label: string;
  value: string;
  current: string;
  onChange: (value: string) => void;
  children?: React.ReactNode;
  disabled?: boolean;
}) {
  const selected = current === value;
  return (
    <label className={`mt-5 block border-t border-stone-300 pt-4 ${disabled ? "text-stone-400" : "cursor-pointer"}`}>
      <span className="flex items-start gap-3">
        <input
          type="radio"
          checked={selected}
          disabled={disabled}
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

function SummaryRow({
  label,
  value,
  link = false,
  green = false,
}: {
  label: string;
  value: string;
  link?: boolean;
  green?: boolean;
}) {
  return (
    <div className="mb-2 flex items-center justify-between">
      <span className={link ? "text-[#007185]" : green ? "text-[#007600]" : ""}>{label}</span>
      <span className={green ? "text-[#007600]" : ""}>{value}</span>
    </div>
  );
}
