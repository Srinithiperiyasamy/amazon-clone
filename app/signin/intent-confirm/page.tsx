'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// ─── Amazon Logo ──────────────────────────────────────────────────────────────
function AmazonLogo() {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[28px] font-bold leading-none tracking-tight text-stone-900">
        amazon<span className="text-sm font-normal text-stone-500">.in</span>
      </span>
      <svg width="70" height="10" viewBox="0 0 72 10">
        <path d="M2 2 C 22 14, 50 14, 70 2" fill="none" stroke="#f90" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M65 0 L71 2 L66 6" fill="#f90" />
      </svg>
    </div>
  );
}

// ─── Page Footer ──────────────────────────────────────────────────────────────
function PageFooter() {
  return (
    <div className="border-t border-stone-200 py-5 text-center">
      <div className="flex justify-center gap-6 text-xs text-[#007185]">
        <a href="#" className="hover:underline">Conditions of Use</a>
        <a href="#" className="hover:underline">Privacy Notice</a>
        <a href="#" className="hover:underline">Help</a>
      </div>
      <p className="mt-1 text-xs text-stone-500">© 1996–2026, Amazon.com, Inc. or its affiliates</p>
    </div>
  );
}

// ─── Sign In Page ─────────────────────────────────────────────────────────────
export default function SignInPage() {
  const router = useRouter();
  const [value, setValue] = useState('');

  const handleContinue = () => {
    if (!value.trim()) return;
    // Navigate to the "new to Amazon" intent-confirm page
    router.push(`/signin/intent-confirm?email=${encodeURIComponent(value)}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      {/* Header */}
      <div className="flex justify-center border-b border-stone-200 py-4">
        <Link href="/">
          <AmazonLogo />
        </Link>
      </div>

      {/* Card */}
      <div className="flex flex-1 items-start justify-center pt-10 pb-10">
        <div className="w-[340px] rounded border border-stone-200 px-6 py-5">
          <h1 className="mb-4 text-xl font-semibold text-stone-900">Sign in or create account</h1>

          <label className="mb-1 block text-sm font-semibold text-stone-900">
            Enter mobile number or email
          </label>
          <input
            type="text"
            value={value}
            onChange={e => setValue(e.target.value)}
            className="w-full rounded border border-stone-400 px-3 py-1.5 text-sm outline-none focus:border-[#e77600] focus:ring-2 focus:ring-[#e77600]/30"
            autoFocus
          />

          <button
            onClick={handleContinue}
            className="mt-3 w-full rounded-full bg-[#febd69] py-2 text-sm font-semibold text-stone-900 hover:bg-[#f3a847] transition-colors"
          >
            Continue
          </button>

          <p className="mt-3 text-xs text-stone-600">
            By continuing, you agree to Amazon's{' '}
            <a href="#" className="text-[#007185] hover:underline">Conditions of Use</a>{' '}
            and{' '}
            <a href="#" className="text-[#007185] hover:underline">Privacy Notice</a>.
          </p>

          <hr className="my-4 border-stone-200" />

          <p className="text-sm font-semibold text-stone-900">Buying for work?</p>
          <a href="#" className="text-sm text-[#007185] hover:underline">Create a free business account</a>
        </div>
      </div>

      <PageFooter />
    </div>
  );
}