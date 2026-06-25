import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';
import { signToken } from '@/lib/auth';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const { identity, password } = await req.json();

  if (!identity || !password) {
    return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
  }

  const isEmail = EMAIL_RE.test(identity);

  const [rows] = await db.execute(
    `SELECT * FROM user WHERE ${isEmail ? 'email' : 'mobile'} = ? LIMIT 1`,
    [isEmail ? identity.toLowerCase() : identity],
  );
  const user = (rows as any[])[0];

  if (!user || !user.isVerified) {
    return NextResponse.json({ error: 'No account found for that email or mobile number' }, { status: 404 });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 });
  }

  const token = signToken({ userId: user.id, email: user.email, mobile: user.mobile, name: user.name });

  const res = NextResponse.json({ success: true, name: user.name });
  res.cookies.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
