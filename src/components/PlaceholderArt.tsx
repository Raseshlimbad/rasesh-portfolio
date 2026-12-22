import type { ReactNode } from 'react';
import styles from './PlaceholderArt.module.css';

const s = styles;
const drawnMark = `${s.mark} ${s.drawn}`;

const drawings = {
  redirects: (
    <>
      {[64, 124, 184, 244, 304].map((y, row) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="48" width="180" height="34" rx="4" className={s.soft} />
          {row !== 3 && <rect x="412" width="180" height="34" rx="4" className={s.solid} />}
          <path
            pathLength="1"
            d={row === 3 ? 'M236 17C310 17 330 77 404 77' : 'M236 17H404'}
            className={row === 3 ? drawnMark : `${s.wire} ${s.drawn}`}
          />
        </g>
      ))}
      <circle cx="320" cy="292" r="46" pathLength="1" className={`${drawnMark} ${s.caught}`} />
    </>
  ),
  phone: (
    <>
      <rect x="220" y="28" width="200" height="420" rx="26" className={s.solid} />
      <rect x="232" y="42" width="176" height="400" rx="16" className={s.paper} />
      <rect x="250" y="72" width="92" height="14" rx="4" className={s.solid} />
      {[0, 1, 2, 3].map((row) => (
        <g key={row} transform={`translate(250 ${118 + row * 62})`}>
          <circle cx="16" cy="16" r="14" className={row === 1 ? s.mark : s.wire} />
          <rect x="44" y="6" width={96 - row * 12} height="8" rx="4" className={s.soft} />
          <rect x="44" y="20" width={62 + row * 9} height="6" rx="3" className={s.soft} />
        </g>
      ))}
    </>
  ),
  slides: (
    <>
      <rect x="196" y="58" width="360" height="220" rx="6" className={s.soft} />
      <rect x="140" y="98" width="360" height="220" rx="6" className={s.paper} />
      <rect x="84" y="138" width="360" height="220" rx="6" className={s.solid} />
      <rect x="116" y="176" width="190" height="20" rx="4" className={s.paper} />
      <rect x="116" y="212" width="120" height="10" rx="4" className={s.soft} />
    </>
  ),
  chart: (
    <>
      <rect x="64" y="56" width="250" height="52" rx="26" className={s.solid} />
      <rect x="150" y="136" width="426" height="226" rx="8" className={s.paper} />
      {[74, 118, 92, 150, 126].map((bar, index) => (
        <rect
          key={bar}
          x={196 + index * 70}
          y={336 - bar}
          width="40"
          height={bar}
          className={index === 3 ? s.pencil : s.soft}
        />
      ))}
    </>
  ),
  board: [3, 2, 1].map((cards, column) => (
    <g key={cards} transform={`translate(${56 + column * 182} 56)`}>
      <rect width="164" height="308" rx="6" className={s.paper} />
      {Array.from({ length: cards }, (_, card) => (
        <rect
          key={card}
          x="14"
          y={16 + card * 84}
          width="136"
          height="68"
          rx="4"
          className={column === 1 && card === 0 ? s.mark : s.soft}
        />
      ))}
    </g>
  )),
  portrait: (
    <>
      <circle cx="240" cy="220" r="84" className={s.solid} />
      <path d="M72 560c0-116 72-196 168-196s168 80 168 196z" className={s.solid} />
      <path
        pathLength="1"
        d="M318 96C262 62 158 88 138 176s28 158 104 158 118-70 108-138-52-104-104-112"
        className={s.mark}
      />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type ArtName = keyof typeof drawings;

/** Stand-in drawings with a visible label. Replace each with a real, sized image. */
export function PlaceholderArt({ art, note }: { art: ArtName; note: string }) {
  const [width, height] = art === 'portrait' ? [480, 560] : [640, 420];
  return (
    <figure className={s.art} data-placeholder>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        aria-hidden="true"
        focusable="false"
      >
        <rect width={width} height={height} className={s.back} />
        {drawings[art]}
      </svg>
      <figcaption>Placeholder image: {note}</figcaption>
    </figure>
  );
}
