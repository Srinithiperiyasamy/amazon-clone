export function formatINR(amount: number) {
  const whole = Math.floor(amount);
  const formatted = whole.toLocaleString("en-IN");
  return formatted;
}