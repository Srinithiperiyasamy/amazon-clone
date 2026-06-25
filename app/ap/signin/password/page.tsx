'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

function PasswordForm() {
  const params = useSearchParams();
  const identity = params.get('identity') || '';
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { refresh } = useAuth();

  const handleSignIn = async () => {
    if (!password) {
      setError('Enter your password');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identity, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Sign in failed');
        return;
      }
      await refresh();
      router.push('/');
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
        <h1 className="mb-4 text-2xl font-normal text-stone-900">Sign in</h1>

        <p className="mb-1 text-sm text-stone-700">{identity}</p>
        <a href="/ap/signin" className="mb-4 inline-block text-xs text-[#007185] hover:underline">Change</a>

        <label className="mb-1 block text-sm font-bold text-stone-900">Password</label>
        <input
          type="password"
          value={password}
          onChange={e => {
            setPassword(e.target.value);
            setError('');
          }}
          onKeyDown={e => e.key === 'Enter' && handleSignIn()}
          className={`mb-1 w-full rounded border px-3 py-2 text-sm outline-none focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600] ${error ? 'border-red-600' : 'border-stone-400'}`}
        />
        {error && (
          <p className="mb-2 flex items-center gap-1 text-xs text-red-600">
            <AlertTriangle size={12} /> {error}
          </p>
        )}

        <button
          onClick={handleSignIn}
          disabled={loading}
          className="mt-3 w-full rounded-sm bg-[#f0c14b] py-1.5 text-sm font-medium text-stone-900 hover:bg-[#e3b53e] disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </div>
    </div>
  );
}

export default function PasswordPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <PasswordForm />
    </Suspense>
  );
}
