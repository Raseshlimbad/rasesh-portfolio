import styles from './Street.module.css';

const HEIGHT = 300;

/** Width and height of each building, from a quiet lane to the middle of town. */
const buildings = [
  [90, 62], [74, 84], [0, 0], [96, 70], [70, 96], [0, 0], [88, 74], [80, 104], [92, 88], [0, 0], [84, 118], [96, 92],
  [78, 132], [104, 108], [82, 146], [96, 124], [74, 168], [108, 138], [86, 184], [94, 152], [78, 206], [112, 170],
  [84, 228], [98, 188], [76, 252], [118, 202], [88, 236], [102, 270], [80, 214], [120, 246], [90, 284],
] as const;

const placed = buildings.reduce<{ x: number; width: number; height: number }[]>((row, [width, height]) => {
  const last = row.at(-1);
  // A gap without a building is a tree.
  return [...row, { x: last ? last.x + (last.width || 56) + 6 : 0, width, height }];
}, []);
const LENGTH = placed.at(-1)!.x + placed.at(-1)!.width;

function windows(x: number, width: number, height: number) {
  const across = Math.floor((width - 16) / 22);
  const down = Math.floor((height - 30) / 28);
  const side = (width - across * 22 + 10) / 2;
  return Array.from({ length: across * down }, (_, index) => {
    const left = x + side + (index % across) * 22;
    const top = HEIGHT - height + 20 + Math.floor(index / across) * 28;
    return `M${left.toFixed(1)} ${top}h12v15h-12z`;
  });
}

const lit = placed.flatMap(({ x, width, height }) => (width ? windows(x, width, height) : []));

export function Skyline({ className }: { className: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${LENGTH} ${HEIGHT}`}>
      <path
        className={styles.building}
        d={placed
          .map(({ x, width, height }) => {
            const top = HEIGHT - height;
            if (!width) return `M${x + 25} ${HEIGHT}v-24a24 24 0 1 1 6 0v24z`;
            const roof = height < 110 ? `l${width / 2} -26l${width / 2} 26` : `h${width}`;
            return `M${x} ${HEIGHT}V${top}${roof}V${HEIGHT}z`;
          })
          .join('')}
      />
      {/* Two sets, so that they do not all look the same. */}
      <path className={styles.window} d={lit.filter((_, index) => index % 3).join('')} />
      <path className={styles.lamp} d={lit.filter((_, index) => index % 3 === 0).join('')} />
    </svg>
  );
}

const STRIPES = 9;

export function Shop({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 320 240">
      <path d="M12 240V26a14 14 0 0 1 14-14h268a14 14 0 0 1 14 14v214z" fill="var(--cobalt)" />
      <rect x="28" y="28" width="264" height="42" rx="9" fill="var(--ink)" />
      <text x="160" y="57" textAnchor="middle" fill="var(--gold)" fontSize="24" fontWeight="740">
        vgdtechnologies.com
      </text>
      <rect x="30" y="110" width="84" height="92" rx="6" className={styles.light} />
      <rect x="206" y="110" width="84" height="92" rx="6" className={styles.light} />
      <path d="M126 240V122a8 8 0 0 1 8-8h52a8 8 0 0 1 8 8v118z" className={styles.light} />
      <path d="M126 240V122l-24 12v106z" fill="var(--ink)" />
      <path d="M44 202v-34h20v34M74 202v-52h26v52" fill="var(--pink)" />
      <path d="M220 202v-46h18v46M248 202v-28h28v28" fill="var(--cobalt)" />
      {Array.from({ length: STRIPES }, (_, index) => (
        <path
          key={index}
          d={`M${8 + index * (304 / STRIPES)} 80h${304 / STRIPES}v30a${152 / STRIPES} 14 0 0 1 ${-304 / STRIPES} 0z`}
          fill={index % 2 ? 'var(--white)' : 'var(--pink)'}
        />
      ))}
    </svg>
  );
}
