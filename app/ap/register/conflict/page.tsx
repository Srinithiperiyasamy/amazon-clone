'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle } from 'lucide-react';

interface PendingRegistration {
  identity: string;
  mobile: string;
  name: string;
  password: string;
}

export default function ConflictPage() {
  const [pending, setPending] = useState<PendingRegistration | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const raw = sessionStorage.getItem('pendingRegistration');
    if (!raw) {
      router.push('/ap/register');
      return;
    }
    setPending(JSON.parse(raw));
  }, [router]);

  if (!pending) return null;

  const handleContinue = async () => {
    if (!agreed) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...pending, forceMobile: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong');
        return;
      }
      sessionStorage.setItem('verifyMobile', pending.mobile);
      sessionStorage.removeItem('pendingRegistration');
      router.push('/ap/verify');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center bg-white pt-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-stone-900">
        amazon<span className="text-sm font-normal text-stone-500">.in</span>
      </h1>

      <div className="flex w-[350px] items-center gap-2 rounded border border-orange-300 bg-orange-50 px-4 py-3 text-sm text-stone-900">
        <AlertTriangle size={16} className="shrink-0 text-orange-500" />
        Mobile number already in use
      </div>

      <div className="mt-3 w-[350px] rounded border border-stone-300 p-6">
        <h2 className="mb-3 text-lg font-bold text-stone-900">Create a new account with the same number?</h2>
        <p className="mb-3 text-sm text-stone-700">
          +91 {pending.mobile} will be removed from the existing account. The existing account will be accessible
          only with the linked email.
        </p>

        <label className="mb-4 flex items-center gap-2 text-sm text-stone-800">
          <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
          I understand and agree to proceed
        </label>

        {error && (
          <p className="mb-3 flex items-center gap-1 text-xs text-red-600">
            <AlertTriangle size={12} /> {error}
          </p>
        )}

        <button
          onClick={handleContinue}
          disabled={!agreed || loading}
          className="mb-2 w-full rounded-sm bg-[#f0c14b] py-1.5 text-sm font-medium text-stone-900 hover:bg-[#e3b53e] disabled:opacity-50"
        >
          {loading ? 'Please wait…' : 'Continue with this number'}
        </button>
        <button
          onClick={() => router.push('/ap/register')}
          className="w-full rounded-full border border-stone-400 py-1.5 text-sm font-medium text-stone-900 hover:bg-stone-100"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
