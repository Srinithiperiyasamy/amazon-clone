import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { generateOtp, sendOtp } from "@/lib/otp";

export async function GET(req: NextRequest) {
  return NextResponse.redirect(new URL("/ap/register", req.url));
}

export async function POST(req: NextRequest) {
  const { identity, mobile, name, password, forceMobile } = await req.json();

  if (!mobile || !name || !password) {
    return NextResponse.json(
      { error: "All fields are required" },
      { status: 400 },
    );
  }
  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters" },
      { status: 400 },
    );
  }

  const [existingRows] = await db.execute("SELECT * FROM user WHERE mobile = ? LIMIT 1", [mobile]);
  const existingMobileUser = (existingRows as any[])[0];

  // Someone already verified with this mobile number — show the conflict screen
  // unless the user has explicitly confirmed they want to take it over.
  if (existingMobileUser && existingMobileUser.isVerified && !forceMobile) {
    return NextResponse.json({ conflict: true, mobile }, { status: 409 });
  }

  const hashed = await bcrypt.hash(password, 10);
  const otp = generateOtp();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  const emailToAttach =
    identity && identity.includes("@") ? identity.toLowerCase() : undefined;

  if (existingMobileUser && forceMobile) {
    // Detach the number from the old account so it can be reused.
    await db.execute("UPDATE user SET mobile = NULL, updatedAt = NOW() WHERE id = ?", [existingMobileUser.id]);
  }

  const [pendingRows] = await db.execute("SELECT id FROM user WHERE mobile = ? LIMIT 1", [mobile]);
  const pendingUser = (pendingRows as any[])[0] ?? { id: crypto.randomUUID() };

  if ((pendingRows as any[]).length > 0) {
    await db.execute(
      `
      UPDATE user
      SET name = ?, mobile = ?, password = ?, otp = ?, otpExpiresAt = ?, isVerified = false, email = ?, updatedAt = NOW()
      WHERE id = ?
      `,
      [name, mobile, hashed, otp, otpExpiresAt, emailToAttach ?? null, pendingUser.id],
    );
  } else {
    await db.execute(
      `
      INSERT INTO user (id, name, email, password, isVerified, mobile, otp, otpExpiresAt)
      VALUES (?, ?, ?, ?, false, ?, ?, ?)
      `,
      [pendingUser.id, name, emailToAttach ?? null, hashed, mobile, otp, otpExpiresAt],
    );
  }

  await sendOtp(mobile, otp, "whatsapp");

  return NextResponse.json({ success: true, userId: pendingUser.id });
}
