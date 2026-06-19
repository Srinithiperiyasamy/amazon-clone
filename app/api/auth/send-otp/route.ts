import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateOtp, sendOtp } from '@/lib/otp';

export async function POST(req: NextRequest) {
  const { mobile, channel } = await req.json();
  if (!mobile) {
    return NextResponse.json({ error: 'Mobile number is required' }, { status: 400 });
  }

  const user = await prisma.user.findFirst({ where: { mobile } });
  if (!user) {
    return NextResponse.json({ error: 'No pending registration found for that number' }, { status: 404 });
  }

  const otp = generateOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await prisma.user.update({ where: { id: user.id }, data: { otp, otpExpiresAt } });
  await sendOtp(mobile, otp, channel === 'sms' ? 'sms' : 'whatsapp');

  return NextResponse.json({ success: true });
}
