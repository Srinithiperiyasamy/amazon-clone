'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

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
function IntentConfirmContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') ?? 'your email';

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
        <div className="w-[340px] rounded border border-stone-200 px-6 py-6">
          <h1 className="mb-3 text-xl font-semibold text-stone-900">
            It looks like you are new to Amazon
          </h1>

          {/* Email row */}
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-stone-700">{email}</span>
            <Link
              href="/signin"
              className="text-sm text-[#007185] hover:underline hover:text-[#c7511f]"
            >
              Change
            </Link>
          </div>

          <p className="mb-4 text-sm text-stone-700">
            Let's create an account using your mobile number
          </p>

          {/* Primary CTA */}
          <button
            onClick={() => router.push('/register')}
            className="w-full rounded-full bg-[#febd69] py-2 text-sm font-semibold text-stone-900 hover:bg-[#f3a847] transition-colors"
          >
            Proceed to create an account
          </button>

          <hr className="my-5 border-stone-200" />

          {/* Already a customer */}
          <p className="mb-1 text-sm font-semibold text-stone-900">Already a customer?</p>
          <Link
            href="/signin"
            className="text-sm text-[#007185] hover:underline hover:text-[#c7511f]"
          >
            Sign in with another email or mobile number
          </Link>
        </div>
      </div>

      <PageFooter />
    </div>
  );
}

// ─── Page Export ──────────────────────────────────────────────────────────────
export default function IntentConfirmPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading…</div>}>
      <IntentConfirmContent />
    </Suspense>
  );
}