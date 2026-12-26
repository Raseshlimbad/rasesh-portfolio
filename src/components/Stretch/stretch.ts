import { calm } from '@/lib/motion';

const NARROW = 80;
const REST = 100;
const WIDE = 125;
const WAVE_SPEED = 1.5;

interface Letter {
  box: HTMLElement;
  /** Centre of the letter at rest, measured from the block. */
  x: number;
  y: number;
  slot: number;
  /** Advance width at the narrow, resting and wide settings. */
  widths: [number, number, number];
  stretch: number;
  speed: number;
  shown: number;
}

const advance = ({ widths: [narrow, rest, wide], stretch }: Letter) =>
  stretch < REST
    ? rest + ((stretch - REST) / (REST - NARROW)) * (rest - narrow)
    : rest + ((stretch - REST) / (WIDE - REST)) * (wide - rest);

/** Splits each line into letters, keeping the spacing the browser chose. */
function split(root: HTMLElement): Letter[][] {
  const home = root.getBoundingClientRect();
  const lines = [...root.children] as HTMLElement[];
  const places = lines.map((line) => {
    const text = line.firstChild as Text;
    return Array.from(text.data.trimEnd(), (character, index) => {
      const range = document.createRange();
      range.setStart(text, index);
      range.setEnd(text, index + 1);
      const { left, top, width, height } = range.getBoundingClientRect();
      return { character, left: left - home.left, width, y: top + height / 2 - home.top };
    });
  });
  const letters = places.map((line, row) => {
    const boxes = line.map(({ character }) => {
      const box = document.createElement('i');
      box.textContent = character;
      return box;
    });
    lines[row].replaceChildren(...boxes);
    return boxes;
  });
  const measure = (setting: number) => {
    root.style.fontStretch = `${setting}%`;
    return letters.map((line) => line.map((box) => box.getBoundingClientRect().width));
  };
  const narrow = measure(NARROW);
  const wide = measure(WIDE);
  const rest = measure(REST);
  root.style.fontStretch = '';
  return places.map((line, row) =>
    line.map(({ left, width, y }, index) => {
      const slot = index < line.length - 1 ? line[index + 1].left - left : width;
      const box = letters[row][index];
      box.style.width = `${slot}px`;
      return {
        box,
        x: left + width / 2,
        y,
        slot,
        widths: [narrow[row][index], rest[row][index], wide[row][index]],
        stretch: REST,
        speed: 0,
        shown: REST,
      };
    }),
  );
}

export function stretch(root: HTMLElement, wave = false) {
  if (calm()) return;
  const words = [...root.children].map((line) => line.textContent ?? '');
  const events = new AbortController();
  const { signal } = events;
  let lines: Letter[][] | undefined;
  let size = 0;
  let pointer: { x: number; y: number } | undefined;
  let ring: { x: number; y: number; since: number } | undefined;
  let frame = 0;

  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lines = undefined;
    [...root.children].forEach((line, index) => (line.textContent = words[index]));
  };

  const draw = (now: number) => {
    let busy = false;
    const reach = size * 1.15;
    const front = ring ? (now - ring.since) * WAVE_SPEED : 0;
    if (ring && front > innerWidth * 1.6) ring = undefined;
    for (const line of lines!) {
      let shift = 0;
      for (const letter of line) {
        let target = REST;
        if (pointer) {
          const distance = Math.hypot(letter.x - pointer.x, letter.y - pointer.y) / reach;
          target = 91 + (WIDE - 91) * Math.exp(-distance * distance);
        }
        if (ring) {
          const gap = (Math.hypot(letter.x - ring.x, letter.y - ring.y) - front) / reach;
          target += (WIDE - target) * Math.exp(-gap * gap * 2);
        }
        letter.speed = (letter.speed + (target - letter.stretch) * 0.12) * 0.74;
        letter.stretch = Math.min(WIDE, Math.max(NARROW, letter.stretch + letter.speed));
        if (Math.abs(letter.speed) > 0.02 || Math.abs(target - letter.stretch) > 0.1) busy = true;
        if (Math.abs(letter.stretch - letter.shown) > 0.35 || !busy) {
          letter.shown = letter.stretch;
          letter.box.style.fontStretch = `${letter.stretch.toFixed(1)}%`;
        }
        letter.box.style.transform = `translateX(${shift.toFixed(2)}px)`;
        shift += advance(letter) - letter.widths[1];
      }
    }
    frame = busy || ring ? requestAnimationFrame(draw) : 0;
  };

  const run = () => {
    if (!lines) {
      size = parseFloat(getComputedStyle(root).fontSize);
      lines = split(root);
    }
    frame ||= requestAnimationFrame(draw);
  };

  const place = ({ clientX, clientY }: { clientX: number; clientY: number }) => {
    const { left, top } = root.getBoundingClientRect();
    return { x: clientX - left, y: clientY - top };
  };

  root.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse') return;
      pointer = place(event);
      run();
    },
    { passive: true, signal },
  );
  root.addEventListener(
    'pointerleave',
    () => {
      pointer = undefined;
      if (lines) run();
    },
    { signal },
  );
  root.addEventListener(
    'click',
    (event) => {
      ring = { ...place(event), since: performance.now() };
      run();
    },
    { signal },
  );

  let width = innerWidth;
  addEventListener(
    'resize',
    () => {
      if (innerWidth === width) return;
      width = innerWidth;
      if (lines) reset();
    },
    { signal },
  );

  if (wave) {
    void document.fonts.ready.then(() => {
      if (signal.aborted) return;
      ring = { x: -size, y: root.clientHeight / 2, since: performance.now() + 250 };
      run();
    });
  }

  return () => {
    events.abort();
    reset();
  };
}
