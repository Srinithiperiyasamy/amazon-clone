import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const { identity } = await req.json();

  if (!identity || typeof identity !== 'string') {
    return NextResponse.json({ error: 'Identity is required' }, { status: 400 });
  }

  const isEmail = EMAIL_RE.test(identity);
  const type = isEmail ? 'email' : 'mobile';

  const user = await prisma.user.findFirst({
    where: isEmail ? { email: identity.toLowerCase() } : { mobile: identity },
  });

  return NextResponse.json({
    exists: !!user && user.isVerified,
    type,
    identity,
  });
}
