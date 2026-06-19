"use client";

export default function DualRangeSlider({
  min,
  max,
  value,
  onChange,
  formatLabel,
}: {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  formatLabel: (n: number) => string;
}) {
  const [low, high] = value;

  const handleLow = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.min(Number(e.target.value), high - 1);
    onChange([next, high]);
  };

  const handleHigh = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Math.max(Number(e.target.value), low + 1);
    onChange([low, next]);
  };

  const lowPct = max > min ? ((low - min) / (max - min)) * 100 : 0;
  const highPct = max > min ? ((high - min) / (max - min)) * 100 : 100;

  return (
    <div className="pt-1">
      <div className="relative h-5">
        <div className="absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full bg-[#d5d9d9]" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#007185]"
          style={{ left: `${lowPct}%`, width: `${Math.max(highPct - lowPct, 0)}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={low}
          onChange={handleLow}
          className="range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={high}
          onChange={handleHigh}
          className="range-thumb pointer-events-none absolute inset-0 w-full appearance-none bg-transparent"
        />
      </div>
      <div className="mt-1 text-[13px] text-[#0F1111]">
        {formatLabel(low)} – {formatLabel(high)}
      </div>
      <style jsx>{`
        .range-thumb::-webkit-slider-thumb {
          pointer-events: auto;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #007185;
          border: 2px solid white;
          box-shadow: 0 0 0 1px #007185;
          cursor: pointer;
        }
        .range-thumb::-moz-range-thumb {
          pointer-events: auto;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #007185;
          border: 2px solid white;
          box-shadow: 0 0 0 1px #007185;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}