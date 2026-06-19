'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';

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

// ─── Inner component that reads search params ─────────────────────────────────
function MobileConflictContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mobile = searchParams.get('mobile') ?? '9500582023';
  const [agreed, setAgreed] = useState(false);

  const handleContinue = () => {
    if (!agreed) return;
    router.push(`/register/verify-otp?mobile=${encodeURIComponent(mobile)}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      {/* Header */}
      <div className="flex justify-center border-b border-stone-200 py-4">
        <Link href="/">
          <AmazonLogo />
        </Link>
      </div>

      {/* Content */}
      <div className="flex flex-1 items-start justify-center pt-10 pb-10">
        <div className="w-[380px] space-y-4">

          {/* Warning banner */}
          <div className="flex items-center gap-3 rounded border border-[#f5c518] bg-[#fffbea] px-4 py-3">
            <AlertTriangle size={18} className="shrink-0 text-[#e77600]" />
            <span className="text-sm font-medium text-stone-800">Mobile number already in use</span>
          </div>

          {/* Card */}
          <div className="rounded border border-stone-200 px-6 py-6">
            <h1 className="mb-4 text-lg font-semibold text-stone-900">
              Create a new account with the same number?
            </h1>

            <p className="mb-5 text-sm text-stone-700">
              +91 {mobile} will be removed from the existing account. The existing account will be
              accessible only with the linked email.
            </p>

            {/* Checkbox */}
            <label className="mb-5 flex cursor-pointer items-start gap-2">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 cursor-pointer accent-[#e77600]"
              />
              <span className="text-sm text-stone-800">I understand and agree to proceed</span>
            </label>

            {/* Continue CTA */}
            <button
              onClick={handleContinue}
              disabled={!agreed}
              className={`mb-3 w-full rounded-full py-2 text-sm font-semibold transition-colors ${
                agreed
                  ? 'bg-[#febd69] text-stone-900 hover:bg-[#f3a847]'
                  : 'cursor-not-allowed bg-[#febd69]/50 text-stone-600'
              }`}
            >
              Continue with this number
            </button>

            {/* Cancel */}
            <button
              onClick={() => router.push('/register')}
              className="w-full rounded-full border border-stone-300 bg-white py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>

      <PageFooter />
    </div>
  );
}

// ─── Page Export ──────────────────────────────────────────────────────────────
export default function MobileConflictPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading…</div>}>
      <MobileConflictContent />
    </Suspense>
  );
}