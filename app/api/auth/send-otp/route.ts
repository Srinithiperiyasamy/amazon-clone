import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { generateOtp, sendOtp } from '@/lib/otp';

export async function POST(req: NextRequest) {
  const { mobile, channel } = await req.json();
  if (!mobile) {
    return NextResponse.json({ error: 'Mobile number is required' }, { status: 400 });
  }

  const [rows] = await db.execute('SELECT id FROM user WHERE mobile = ? LIMIT 1', [mobile]);
  const user = (rows as any[])[0];
  if (!user) {
    return NextResponse.json({ error: 'No pending registration found for that number' }, { status: 404 });
  }

  const otp = generateOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await db.execute('UPDATE user SET otp = ?, otpExpiresAt = ?, updatedAt = NOW() WHERE id = ?', [
    otp,
    otpExpiresAt,
    user.id,
  ]);
  await sendOtp(mobile, otp, channel === 'sms' ? 'sms' : 'whatsapp');

  return NextResponse.json({ success: true });
}
