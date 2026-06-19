'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, MessageCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function VerifyPage() {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendMsg, setResendMsg] = useState('');
  const router = useRouter();
  const { refresh } = useAuth();

  useEffect(() => {
    const saved = sessionStorage.getItem('verifyMobile');
    if (!saved) {
      router.push('/ap/register');
      return;
    }
    setMobile(saved);
  }, [router]);

  const handleVerify = async () => {
    if (!otp) {
      setError('Enter the OTP');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Verification failed');
        return;
      }
      sessionStorage.removeItem('verifyMobile');
      await refresh();
      router.push('/');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async (channel: 'whatsapp' | 'sms') => {
    setResendMsg('');
    await fetch('/api/auth/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile, channel }),
    });
    setResendMsg(channel === 'sms' ? 'OTP sent by SMS' : 'OTP resent on WhatsApp');
  };

  if (!mobile) return null;

  return (
    <div className="flex min-h-screen flex-col items-center bg-white pt-10">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-stone-900">
        amazon<span className="text-sm font-normal text-stone-500">.in</span>
      </h1>

      <div className="w-[350px] rounded border border-stone-300 p-6">
        <h2 className="mb-1 flex items-center gap-2 text-xl font-bold text-stone-900">
          <MessageCircle size={20} className="text-green-600" /> Verify with WhatsApp
        </h2>
        <p className="mb-3 text-sm text-stone-700">Enter the OTP we sent you on WhatsApp.</p>
        <p className="mb-4 text-sm text-stone-800">
          IN +91 {mobile} <a href="/ap/register" className="text-[#007185] hover:underline">Change</a>
        </p>

        <label className="mb-1 block text-sm font-bold text-stone-900">Enter OTP</label>
        <input
          type="text"
          value={otp}
          onChange={e => {
            setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
            setError('');
          }}
          className="mb-1 w-full rounded border border-stone-400 px-3 py-2 text-sm outline-none focus:border-[#e77600] focus:ring-1 focus:ring-[#e77600]"
        />
        {error && (
          <p className="mb-2 flex items-center gap-1 text-xs text-red-600">
            <AlertTriangle size={12} /> {error}
          </p>
        )}

        <button
          onClick={handleVerify}
          disabled={loading}
          className="mb-3 w-full rounded-sm bg-[#f0c14b] py-1.5 text-sm font-medium text-stone-900 hover:bg-[#e3b53e] disabled:opacity-60"
        >
          {loading ? 'Verifying…' : 'Create your Amazon account'}
        </button>

        <button onClick={() => handleResend('whatsapp')} className="mb-3 block text-xs text-[#007185] hover:underline">
          Resend OTP
        </button>

        <hr className="mb-3 border-stone-200" />

        <p className="mb-2 text-sm font-bold text-stone-900">Don&apos;t have WhatsApp?</p>
        <button
          onClick={() => handleResend('sms')}
          className="w-full rounded-full border border-stone-400 py-1.5 text-sm font-medium text-stone-900 hover:bg-stone-100"
        >
          Send OTP by SMS
        </button>
        {resendMsg && <p className="mt-2 text-xs text-green-700">{resendMsg}</p>}

        <p className="mt-4 text-xs text-stone-500">
          Demo note: no real WhatsApp/SMS is sent — the OTP is printed to your server (terminal) console.
        </p>
      </div>
    </div>
  );
}
