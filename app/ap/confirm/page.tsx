'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

function ConfirmForm() {
  const params = useSearchParams();
  const identity = params.get('identity') || '';
  const router = useRouter();

  return (
    <div className="w-[350px] rounded border border-stone-300 p-6">
      <h1 className="mb-4 text-2xl font-normal text-stone-900">It looks like you are new to Amazon</h1>

      <div className="mb-4 flex items-center gap-2 text-sm text-stone-800">
        <span>{identity}</span>
        <a href="/ap/signin" className="text-[#007185] hover:underline">Change</a>
      </div>

      <p className="mb-3 text-sm text-stone-700">Let&apos;s create an account using your mobile number</p>

      <button
        onClick={() => router.push(`/ap/register?identity=${encodeURIComponent(identity)}`)}
        className="w-full rounded-sm bg-[#f0c14b] py-1.5 text-sm font-medium text-stone-900 hover:bg-[#e3b53e]"
      >
        Proceed to create an account
      </button>

      <hr className="my-4 border-stone-200" />

      <p className="text-sm font-bold text-stone-900">Already a customer?</p>
      <a href="/ap/signin" className="text-xs text-[#007185] hover:underline">
        Sign in with another email or mobile number
      </a>
    </div>
  );
}

export default function ConfirmPage() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-white pt-10">
      <Link href="/" className="mb-6 text-3xl font-bold tracking-tight text-stone-900">
        amazon<span className="text-sm font-normal text-stone-500">.in</span>
      </Link>
      <Suspense fallback={<div className="w-[350px] rounded border border-stone-300 p-6 text-center">Loading...</div>}>
        <ConfirmForm />
      </Suspense>
    </div>
  );
}
