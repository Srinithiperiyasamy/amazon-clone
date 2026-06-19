"use client";

import { useEffect, useState } from "react";

function formatHMS(totalSeconds: number) {
  const s = Math.max(0, totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(sec)}`;
}

export default function CountdownBadge({ initialSeconds }: { initialSeconds: number }) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (remaining <= 0) {
    return <span className="text-[11px] font-bold text-[#565959]">Deal ended</span>;
  }

  return (
    <span className="text-[11px] font-bold text-[#CC0C39]">Ends in {formatHMS(remaining)}</span>
  );
}