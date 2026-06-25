'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

function RegisterForm() {
  const params = useSearchParams();
  const identity = params.get('identity') || '';
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // If the user originally typed their mobile number on the sign-in screen, prefill it here.
  useEffect(() => {
    if (/^\d{10}$/.test(identity)) {
      setMobile(identity);
    }
  }, [identity]);

  const handleVerify = async () => {
    if (!mobile || !name || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (!/^\d{10}$/.test(mobile)) {
      setError('Enter a valid 10 digit mobile number');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identity, mobile, name, password }),
      });
      const data = await res.json();

      if (res.status === 409) {
        sessionStorage.setItem('pendingRegistration', JSON.stringify({ identity, mobile, name, password }));
        router.push('/ap/register/conflict');
        return;
      }
      if (!res.ok) {
        setError(data.error || 'Registration failed');
        return;
      }
      sessionStorage.setItem('verifyMobile', mobile);
      router.push('/ap/verify');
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
        <h1 className="mb-4 text-2xl font-normal text-stone-900">Create Account</h1>

        <label className="mb-1 block text-sm font-bold text-stone-900">Mobile number</label>
        <div className="mb-3 flex">
          <select className="w-[78px] rounded-l border border-r-0 border-stone-400 bg-stone-50 px-1 text-sm outline-none">
            <option>IN +91</option>
          </select>
          <input
            type="text"
            value={mobile}
            onChange={e => {
              setMobile(e.target.value.replace(/\D/g, '').slice(0, 10));
              setError('');
            }}
            className="w-full rounded-r border border-stone-400 px-3 py-2 text-sm outline-none focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600]"
          />
        </div>

        <label className="mb-1 block text-sm font-bold text-stone-900">Your name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="First and last name"
          className="mb-3 w-full rounded border border-stone-400 px-3 py-2 text-sm outline-none focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600]"
        />

        <label className="mb-1 block text-sm font-bold text-stone-900">Password (at least 6 characters)</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="mb-1 w-full rounded border border-stone-400 px-3 py-2 text-sm outline-none focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600]"
        />
        <p className="mb-3 text-xs text-stone-500">ⓘ Passwords must be at least 6 characters.</p>

        {error && (
          <p className="mb-3 flex items-center gap-1 text-xs text-red-600">
            <AlertTriangle size={12} /> {error}
          </p>
        )}

        <p className="mb-3 text-xs text-stone-700">
          To verify your number, we will send you a message with a temporary code. Message and data rates may apply.
        </p>

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full rounded-sm bg-[#f0c14b] py-1.5 text-sm font-medium text-stone-900 hover:bg-[#e3b53e] disabled:opacity-60"
        >
          {loading ? 'Please wait…' : 'Verify mobile number'}
        </button>

        <hr className="my-4 border-stone-200" />

        <p className="text-sm font-bold text-stone-900">Already a customer?</p>
        <a href="/ap/signin" className="text-xs text-[#007185] hover:underline">Sign in instead</a>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
