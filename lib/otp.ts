export function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Mock OTP sender — replace with a real provider (Twilio, MSG91, Gupshup, etc.) in production.
// For now the OTP is just logged to the server console so you can test the flow end to end.
export async function sendOtp(mobile: string, otp: string, channel: 'whatsapp' | 'sms' = 'whatsapp') {
  console.log(`[MOCK ${channel.toUpperCase()} OTP] -> ${mobile}: ${otp}`);
  return true;
}
