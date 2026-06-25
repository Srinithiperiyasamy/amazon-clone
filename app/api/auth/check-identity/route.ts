import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const { identity } = await req.json();

  if (!identity || typeof identity !== 'string') {
    return NextResponse.json({ error: 'Identity is required' }, { status: 400 });
  }

  const isEmail = EMAIL_RE.test(identity);
  const type = isEmail ? 'email' : 'mobile';

  const [rows] = await db.execute(
    `SELECT id, isVerified FROM user WHERE ${isEmail ? 'email' : 'mobile'} = ? LIMIT 1`,
    [isEmail ? identity.toLowerCase() : identity],
  );
  const user = (rows as any[])[0];

  return NextResponse.json({
    exists: !!user && user.isVerified,
    type,
    identity,
  });
}
