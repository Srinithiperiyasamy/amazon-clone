import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { signToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  const { mobile, otp } = await req.json();

  if (!mobile || !otp) {
    return NextResponse.json({ error: 'Mobile number and OTP are required' }, { status: 400 });
  }

  const [rows] = await db.execute('SELECT * FROM user WHERE mobile = ? LIMIT 1', [mobile]);
  const user = (rows as any[])[0];
  if (!user) {
    return NextResponse.json({ error: 'No pending registration found for that number' }, { status: 404 });
  }

  if (!user.otp || user.otp !== otp) {
    return NextResponse.json({ error: 'Incorrect OTP' }, { status: 401 });
  }
  if (user.otpExpiresAt && user.otpExpiresAt < new Date()) {
    return NextResponse.json({ error: 'OTP has expired, please resend it' }, { status: 401 });
  }

  await db.execute(
    'UPDATE user SET isVerified = true, otp = NULL, otpExpiresAt = NULL, updatedAt = NOW() WHERE id = ?',
    [user.id],
  );
  const verifiedUser = { ...user, isVerified: true, otp: null, otpExpiresAt: null };

  const token = signToken({
    userId: verifiedUser.id,
    email: verifiedUser.email,
    mobile: verifiedUser.mobile,
    name: verifiedUser.name,
  });

  const res = NextResponse.json({ success: true, name: verifiedUser.name });
  res.cookies.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
