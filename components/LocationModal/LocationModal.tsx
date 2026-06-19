'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { useLocation } from '@/contexts/LocationContext';
import { useAuth } from '@/contexts/AuthContext';

export default function LocationModal() {
  // Adjust these names to match your actual LocationContext shape.
const {
  isModalOpen,
  closeModal,
  location,
  setLocationByPincode,
} = useLocation();
  const { user } = useAuth();
  const router = useRouter();

  const initialPincode = location?.pincode ?? location?.label?.match(/\d{6}/)?.[0] ?? '';
  const [pincode, setPincodeInput] = useState(initialPincode);
  const [error, setError] = useState('');

  if (!isModalOpen) return null;

  const handleSignIn = () => {
    // Remember that the location modal should reopen once sign-in completes.
    sessionStorage.setItem('reopenLocationModal', '1');
    closeModal();
    router.push('/ap/signin');
  };

  const handleAddAddress = () => {
    closeModal();
    router.push('/account/addresses/add');
  };

  const handleApply = () => {
  const trimmed = pincode.trim();

  if (!/^\d{6}$/.test(trimmed)) {
    setError('Enter a valid 6 digit pincode');
    return;
  }

  setLocationByPincode(trimmed);
  setError('');
  closeModal();
};

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40"
      onClick={closeModal}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-[400px] rounded bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 className="text-lg font-bold text-stone-900">Choose your location</h2>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close"
            className="rounded p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-5">
          <p className="mb-4 text-sm text-stone-700">
            Select a delivery location to see product availability and delivery options
          </p>

          {user ? (
            <a
              href="#"
              onClick={e => {
                e.preventDefault();
                handleAddAddress();
              }}
              className="mb-4 block text-[15px] font-medium text-[#007185] hover:text-[#c7511f] hover:underline"
            >
              Add an address or pick-up point
            </a>
          ) : (
            <button
              type="button"
              onClick={handleSignIn}
              className="mb-1 w-full rounded-sm bg-[#febd69] py-2 text-sm font-semibold text-stone-900 hover:bg-[#f3a847] transition-colors"
            >
              Sign in to see your addresses
            </button>
          )}

          <hr className="my-4 border-stone-200" />
          <p className="-mt-6 mb-3 text-center text-[13px] text-stone-500">
            <span className="bg-white px-2">or enter an Indian pincode</span>
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              inputMode="numeric"
              value={pincode}
              onChange={e => {
                setPincodeInput(e.target.value);
                setError('');
              }}
              onKeyDown={e => e.key === 'Enter' && handleApply()}
              placeholder="Enter pincode"
              className={`flex-1 rounded border px-3 py-2 text-sm outline-none focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] ${
                error ? 'border-red-600' : 'border-stone-400'
              }`}
            />
            <button
              type="button"
              onClick={handleApply}
              className="rounded border border-stone-400 px-5 text-sm font-medium text-stone-900 hover:bg-stone-100"
            >
              Apply
            </button>
          </div>
          {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}