import styles from './Stall.module.css';

/** 1000 by 600 units. The tray edges here must match TRAY in use-pile.ts. */
const VIEW = '0 0 1000 600';

/** Everything behind the berries: the horn, its sound, and the inside of the tray. */
export function CartBack({ level }: { level: number }) {
  return (
    <svg viewBox={VIEW} aria-hidden="true">
      <rect x="106" y="150" width="16" height="240" rx="6" fill="#16287f" />
      <g transform="translate(0 78)">
        <path d="M118 62 L58 26 Q44 74 58 122 L118 88 Z" fill="var(--gold)" />
        <ellipse cx="55" cy="74" rx="15" ry="49" fill="#a8730a" />
        <rect x="112" y="55" width="40" height="40" rx="9" fill="var(--ink)" />
      </g>
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <path
          key={index}
          className={styles.wave}
          data-on={index < level || undefined}
          d={`M${24 - index * 17} ${122 - index * 9} Q${8 - index * 21} 152 ${24 - index * 17} ${182 + index * 9}`}
        />
      ))}
      <path d="M179 210 L931 210 L905 356 L205 356 Z" fill="#16287f" />
    </svg>
  );
}

/** Everything in front of the berries: the rim, the painted side and the wheels. */
export function CartFront() {
  return (
    <svg viewBox={VIEW} aria-hidden="true">
      <path d="M10 372 H200" stroke="#16287f" strokeWidth="18" strokeLinecap="round" />
      <path d="M172 204 L205 356 M938 204 L905 356" stroke="var(--gold)" strokeWidth="15" strokeLinecap="round" />
      <rect x="170" y="336" width="770" height="128" rx="10" fill="var(--cobalt)" />
      <rect x="170" y="336" width="770" height="20" rx="8" fill="var(--gold)" />
      <rect x="190" y="370" width="730" height="80" rx="6" fill="none" stroke="var(--pink)" strokeWidth="4" />
      {[214, 896].map((x) => (
        <g key={x} fill="var(--lime)">
          {[0, 60, 120, 180, 240, 300].map((turn) => (
            <ellipse key={turn} cx={x} cy="399" rx="5.5" ry="12" transform={`rotate(${turn} ${x} 410)`} />
          ))}
          <circle cx={x} cy="410" r="6" fill="var(--gold)" />
        </g>
      ))}
      <text
        x="555"
        y="428"
        textAnchor="middle"
        fontSize="59"
        fill="var(--gold)"
        style={{ fontFamily: 'var(--font-saying)' }}
      >
        બોલે તેના બોર વેચાય
      </text>
      {[318, 792].map((x) => (
        <g key={x} transform={`translate(${x} 514)`}>
          <g data-wheel>
            <circle r="80" fill="none" stroke="var(--ink)" strokeWidth="13" />
            <circle r="70" fill="none" stroke="var(--white)" strokeWidth="5" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => (
              <line key={n} x1="-69" x2="69" transform={`rotate(${n * 22.5})`} stroke="var(--white)" strokeWidth="3" />
            ))}
            <circle r="13" fill="var(--gold)" />
          </g>
        </g>
      ))}
    </svg>
  );
}

const skins = ['#c9de3f', '#ffc02e', '#a63d1c', '#8fbf3a', '#d9662a'];

/** A heaped cart, drawn once: rows of berries, each row shorter than the one below. */
const heap = [19, 20, 19, 18, 15, 11, 6].flatMap((count, row) =>
  Array.from({ length: count }, (_, index) => ({
    x: 555 + (index - (count - 1) / 2) * 32,
    y: 334 - row * 27,
    skin: skins[(index * 3 + row * 2) % skins.length],
  })),
);

export function Heap() {
  return (
    <svg viewBox={VIEW} aria-hidden="true">
      {heap.map(({ x, y, skin }) => (
        <circle key={`${x} ${y}`} cx={x} cy={y} r="15.5" fill={skin} />
      ))}
    </svg>
  );
}
