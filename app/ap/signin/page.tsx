'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export default function SignInPage() {
  const [identity, setIdentity] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleContinue = async () => {
    if (!identity.trim()) {
      setError('Enter your mobile phone number or email');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/check-identity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identity: identity.trim() }),
      });
      const data = await res.json();

      if (data.exists) {
        router.push(`/ap/signin/password?identity=${encodeURIComponent(identity.trim())}`);
      } else {
        router.push(`/ap/confirm?identity=${encodeURIComponent(identity.trim())}`);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-white pt-10">
      <Link href="/" className="mb-6 text-3xl font-bold tracking-tight text-stone-900">
        amazon<span className="text-sm font-normal text-stone-500">.in</span>
      </Link>

      <div className="w-[350px] rounded border border-stone-300 p-6">
        <h1 className="mb-4 text-2xl font-normal text-stone-900">Sign in or create account</h1>

        <label className="mb-1 block text-sm font-bold text-stone-900">Enter mobile number or email</label>
        <input
          type="text"
          value={identity}
          onChange={e => {
            setIdentity(e.target.value);
            setError('');
          }}
          onKeyDown={e => e.key === 'Enter' && handleContinue()}
          className={`mb-1 w-full rounded border px-3 py-2 text-sm outline-none focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] ${error ? 'border-red-600' : 'border-stone-400'}`}
        />
        {error && (
          <p className="mb-2 flex items-center gap-1 text-xs text-red-600">
            <AlertTriangle size={12} /> {error}
          </p>
        )}

        <button
          onClick={handleContinue}
          disabled={loading}
          className="mt-3 w-full rounded-sm bg-[#f0c14b] py-1.5 text-sm font-medium text-stone-900 hover:bg-[#e3b53e] disabled:opacity-60"
        >
          {loading ? 'Please wait…' : 'Continue'}
        </button>

        <p className="mt-4 text-xs text-stone-700">
          By continuing, you agree to Amazon&apos;s{' '}
          <a href="#" className="text-[#007185] hover:underline">Conditions of Use</a> and{' '}
          <a href="#" className="text-[#007185] hover:underline">Privacy Notice</a>.
        </p>

        <hr className="my-4 border-stone-200" />

        <p className="text-sm font-bold text-stone-900">Buying for work?</p>
        <a href="#" className="text-xs text-[#007185] hover:underline">Create a free business account</a>
      </div>
    </div>
  );
}
