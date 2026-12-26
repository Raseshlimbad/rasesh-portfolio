import type { ReactNode } from 'react';

const INK = '#2b0a24';
const PINK = '#ff5595';
const GOLD = '#ffc02e';
const COBALT = '#2340c4';
const MINT = '#bfebdd';

const bars = [22, 40, 30, 58, 46, 72];
const events = [
  [12, 34, 58, PINK],
  [78, 34, 26, GOLD],
  [122, 58, 82, COBALT],
  [34, 82, 48, MINT],
  [100, 82, 26, PINK],
  [12, 106, 92, GOLD],
] as const;

/** Simple drawings of what each app does, for projects without a screenshot. */
const sketches: Record<string, ReactNode> = {
  aivora: (
    <>
      <rect x="12" y="14" width="78" height="20" rx="10" fill={MINT} />
      <rect x="26" y="42" width="64" height="20" rx="10" fill={PINK} />
      <rect x="12" y="70" width="52" height="20" rx="10" fill={MINT} />
      <rect x="12" y="112" width="78" height="16" rx="8" fill="none" stroke={INK} strokeWidth="2.5" />
      <rect x="104" y="14" width="104" height="114" rx="8" fill={INK} />
      {bars.map((height, index) => (
        <rect
          key={index}
          x={114 + index * 15}
          y={118 - height}
          width="10"
          height={height}
          rx="2"
          fill={index === 5 ? GOLD : COBALT}
        />
      ))}
    </>
  ),
  eventlo: (
    <>
      <rect x="12" y="12" width="70" height="10" rx="5" fill={INK} />
      {[0, 1, 2, 3, 4].map((row) => (
        <path key={row} d={`M12 ${30 + row * 24}H208`} stroke="#d9d3da" strokeWidth="1.5" />
      ))}
      {[1, 2, 3, 4, 5, 6].map((column) => (
        <path key={column} d={`M${12 + column * 28} 30V126`} stroke="#d9d3da" strokeWidth="1.5" />
      ))}
      {events.map(([x, y, width, colour]) => (
        <rect key={`${x} ${y}`} x={x + 2} y={y} width={width - 4} height="15" rx="4" fill={colour} />
      ))}
    </>
  ),
  kanso: (
    <>
      {[14, 82, 150].map((x) => (
        <rect key={x} x={x} y="8" width="56" height="124" rx="9" fill="none" stroke={INK} strokeWidth="3" />
      ))}
      <circle cx="42" cy="50" r="17" fill="none" stroke={MINT} strokeWidth="7" />
      <path d="M42 33a17 17 0 1 1-16 23" fill="none" stroke={PINK} strokeWidth="7" strokeLinecap="round" />
      <path d="M24 88h36M24 100h24" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: 24 }, (_, day) => (
        <circle
          key={day}
          cx={92 + (day % 4) * 12}
          cy={30 + Math.floor(day / 4) * 14}
          r="4.5"
          fill={(day * 7) % 5 < 3 ? COBALT : '#e4dfe5'}
        />
      ))}
      <path
        d="M160 30h36M160 44h30M160 58h36M160 72h22"
        stroke={GOLD}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  ),
};

export function Sketch({ of }: { of: string }) {
  return (
    <svg viewBox="0 0 220 140" aria-hidden="true">
      <rect width="220" height="140" fill="#fff" />
      {sketches[of]}
    </svg>
  );
}
