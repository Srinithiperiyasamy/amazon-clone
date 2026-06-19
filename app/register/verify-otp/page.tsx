'use client';

import { useState, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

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

// ─── WhatsApp SVG icon ────────────────────────────────────────────────────────
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#25D366" />
      <path
        d="M22.5 9.5A9.17 9.17 0 0 0 16 7a9.25 9.25 0 0 0-8.01 13.87L7 25l4.26-.98A9.25 9.25 0 0 0 25.25 16 9.17 9.17 0 0 0 22.5 9.5Zm-6.5 14.2a7.68 7.68 0 0 1-3.91-1.07l-.28-.17-2.53.58.6-2.46-.18-.29A7.7 7.7 0 1 1 16 23.7Zm4.22-5.77c-.23-.12-1.37-.67-1.58-.75-.21-.08-.36-.12-.52.12s-.6.75-.73.9c-.13.16-.27.18-.5.06a6.32 6.32 0 0 1-1.86-1.15 6.98 6.98 0 0 1-1.29-1.61c-.13-.23-.01-.35.1-.47.1-.1.23-.27.35-.4.12-.13.16-.23.24-.38s.04-.29-.02-.41-.52-1.24-.71-1.7c-.19-.44-.38-.38-.52-.39h-.44c-.15 0-.4.06-.61.29s-.8.78-.8 1.9.82 2.2.93 2.35c.12.15 1.62 2.47 3.92 3.46.55.24.97.38 1.31.49.55.17 1.05.15 1.44.09.44-.07 1.37-.56 1.56-1.1.2-.54.2-1 .14-1.1-.06-.1-.21-.16-.44-.27Z"
        fill="white"
      />
    </svg>
  );
}

// ─── 6-digit OTP Input ────────────────────────────────────────────────────────
function OtpInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode="numeric"
      maxLength={6}
      value={value}
      onChange={e => onChange(e.target.value.replace(/\D/g, '').slice(0, 6))}
      className="w-full rounded border border-stone-400 px-3 py-2 text-center text-lg tracking-[0.5em] outline-none focus:border-[#e77600] focus:ring-2 focus:ring-[#e77600]/30"
      autoFocus
      placeholder="      "
    />
  );
}

// ─── Inner component that reads search params ─────────────────────────────────
function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mobile = searchParams.get('mobile') ?? '9500582023';
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [smsSent, setSmsSent] = useState(false);

  const handleCreate = () => {
    if (otp.length < 6) {
      setError('Please enter the 6-digit OTP.');
      return;
    }
    setError('');
    // Navigate to home (or success page) after account creation
    router.push('/');
  };

  const handleSendSms = () => {
    setSmsSent(true);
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
        <div className="w-[380px] rounded border border-stone-200 px-6 py-7">

          {/* Title row */}
          <div className="mb-1 flex items-center gap-3">
            <WhatsAppIcon />
            <h1 className="text-xl font-semibold text-stone-900">Verify with WhatsApp</h1>
          </div>

          <p className="mb-1 mt-3 text-sm text-stone-700">
            Enter the OTP we sent on WhatsApp.
          </p>
          <div className="mb-5 flex items-center gap-1 text-sm">
            <span className="text-stone-700">IN +91{mobile}</span>
            <Link
              href="/register"
              className="text-[#007185] hover:underline hover:text-[#c7511f]"
            >
              Change
            </Link>
          </div>

          {/* OTP label */}
          <label className="mb-1 block text-[13px] font-semibold text-stone-900">Enter OTP</label>
          <OtpInput value={otp} onChange={setOtp} />
          {error && <p className="mt-1 text-xs text-red-600">{error}</p>}

          {/* Create account CTA */}
          <button
            onClick={handleCreate}
            className="mt-4 w-full rounded-full bg-[#febd69] py-2 text-sm font-semibold text-stone-900 hover:bg-[#f3a847] transition-colors"
          >
            Create your Amazon account
          </button>

          <p className="mt-3 text-xs text-stone-600">
            By creating an account or logging in, you agree to Amazon's{' '}
            <a href="#" className="text-[#007185] hover:underline">Conditions of Use</a>{' '}
            and{' '}
            <a href="#" className="text-[#007185] hover:underline">Privacy Policy</a>.
          </p>

          {/* Resend OTP */}
          <div className="mt-4">
            {smsSent ? (
              <p className="text-sm text-green-600">OTP sent via SMS!</p>
            ) : (
              <button
                onClick={() => {}}
                className="text-sm text-[#007185] hover:underline hover:text-[#c7511f]"
              >
                Resend OTP
              </button>
            )}
          </div>

          {/* Divider */}
          <div className="my-4 flex items-center gap-2">
            <div className="flex-1 border-t border-stone-300" />
            <span className="text-xs text-stone-500">or</span>
            <div className="flex-1 border-t border-stone-300" />
          </div>

          {/* Don't have WhatsApp */}
          <p className="mb-2 text-sm font-semibold text-stone-900">Don't have WhatsApp?</p>
          <button
            onClick={handleSendSms}
            className="w-full rounded-full border border-stone-400 bg-white py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 transition-colors"
          >
            Send OTP by SMS
          </button>
        </div>
      </div>

      <PageFooter />
    </div>
  );
}

// ─── Page Export ──────────────────────────────────────────────────────────────
export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading…</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}