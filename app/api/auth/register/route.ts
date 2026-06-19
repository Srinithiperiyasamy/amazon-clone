import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { generateOtp, sendOtp } from "@/lib/otp";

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

  const existingMobileUser = await prisma.user.findFirst({
    where: {
      mobile: mobile,
    },
  });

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
    await prisma.user.update({
  where: { id: existingMobileUser.id },
  data: { mobile: null },
});
  }

  const pendingUser = await prisma.user.upsert({
    where: { mobile: mobile },
    update: {
          name,
          mobile: mobile,
          password: hashed,
          otp,
          otpExpiresAt,
          isVerified: false,
          email: emailToAttach,
},
    create: {
         mobile: mobile,
         name,
         password: hashed,
         otp,
         otpExpiresAt,
         isVerified: false,
         email: emailToAttach,
},
  });

  await sendOtp(mobile, otp, "whatsapp");

  return NextResponse.json({ success: true, userId: pendingUser.id });
}
