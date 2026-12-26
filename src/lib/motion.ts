export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const COLOURS = ['#ff5595', '#ffc02e', '#2340c4', '#bfebdd', '#ffffff'];

/** A layer for effects that sit above the page and never take a click. */
function layer(x: number, y: number) {
  const box = document.createElement('div');
  box.className = 'effect';
  box.ariaHidden = 'true';
  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
  document.body.append(box);
  return box;
}

/** Every click on the page earns what a search result wants: one more click. */
export function plusOne(x: number, y: number) {
  if (calm()) return;
  const box = layer(x, y);
  box.innerHTML = '<i></i><i></i><b>+1 click</b>';
  setTimeout(() => box.remove(), 950);
}

/** A burst of small result cards. */
export function celebrate(x: number, y: number) {
  if (calm()) return;
  const box = layer(x, y);
  const pieces = Array.from({ length: 34 }, (_, index) => {
    const piece = document.createElement('s');
    const turn = (index / 34) * Math.PI * 2;
    const reach = 90 + ((index * 53) % 170);
    const side = Math.cos(turn) * reach;
    const up = Math.sin(turn) * reach - 90;
    const spin = ((index * 97) % 540) - 270;
    piece.style.background = COLOURS[index % COLOURS.length];
    box.append(piece);
    return piece.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0.3)', opacity: 1 },
        { transform: `translate(${side}px, ${up}px) rotate(${spin}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' },
        { transform: `translate(${side * 1.2}px, ${up + 320}px) rotate(${spin * 2}deg)`, opacity: 0 },
      ],
      { duration: 1300 + ((index * 31) % 400), easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)', fill: 'forwards' },
    ).finished;
  });
  void Promise.allSettled(pieces).then(() => box.remove());
}

/** A jump that travels outwards from the place that was pressed. */
export function jump(things: Iterable<Element>, x: number, y: number, reach = 700) {
  if (calm()) return;
  const places = Array.from(things, (thing) => ({ thing, box: thing.getBoundingClientRect() }));
  for (const { thing, box } of places) {
    const away = Math.hypot(box.left + box.width / 2 - x, box.top + box.height / 2 - y);
    const force = 1 - away / reach;
    if (force <= 0) continue;
    thing.animate(
      [
        { translate: '0 0', scale: 1 },
        { translate: `0 ${-26 * force}px`, scale: 1 + 0.35 * force, offset: 0.35, easing: 'ease-in-out' },
        { translate: '0 0', scale: 1 },
      ],
      { duration: 520, delay: away * 0.9, easing: 'ease-out' },
    );
  }
}
