import { useEffect, useRef, type RefObject } from 'react';
import { berrySprites, LOOKS } from './berries';
import { Pile, type World } from './pile';

/** The cart drawing is 1000 units wide. These are the edges of its tray. */
const UNITS = 1000;
const TRAY = { left: 205, right: 905, rim: 214, floor: 352 };
const RADIUS = 15.5;
/** Berries that fall in per frame. */
const POUR = 2;

interface Parts {
  scene: RefObject<HTMLElement | null>;
  cart: RefObject<HTMLElement | null>;
  street: RefObject<HTMLElement | null>;
  canvas: RefObject<HTMLCanvasElement | null>;
}

/** Keeps the pile on the canvas at `count` berries. */
export function usePile({ scene, cart, street, canvas }: Parts, count: number) {
  const wanted = useRef(count);
  const nudge = useRef<() => void>(() => {});

  useEffect(() => {
    wanted.current = count;
    nudge.current();
  }, [count]);

  useEffect(() => {
    const sceneEl = scene.current!;
    const canvasEl = canvas.current!;
    const pen = canvasEl.getContext('2d')!;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let pile: Pile;
    let sprites: HTMLCanvasElement[] = [];
    let radius = 1;
    let ratio = 1;
    let mouth = { left: 0, right: 0, top: 0 };
    let frame = 0;
    let visible = true;
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const measure = (): World => {
      const box = sceneEl.getBoundingClientRect();
      const cartBox = cart.current!.getBoundingClientRect();
      const streetBox = street.current!.getBoundingClientRect();
      const scale = cartBox.width / UNITS;
      const x = (unit: number) => cartBox.left - box.left + unit * scale;
      const y = (unit: number) => cartBox.top - box.top + unit * scale;

      ratio = Math.min(devicePixelRatio, 2);
      radius = RADIUS * scale;
      sprites = berrySprites(radius, ratio);
      canvasEl.width = box.width * ratio;
      canvasEl.height = box.height * ratio;
      mouth = { left: x(TRAY.left + 150), right: x(TRAY.right - 150), top: y(-330) };

      const left = x(TRAY.left);
      const right = x(TRAY.right);
      const rim = y(TRAY.rim);
      const floor = y(TRAY.floor);
      return {
        width: box.width,
        ground: streetBox.top - box.top + 14 * scale,
        wallRadius: 7 * scale,
        walls: [
          { x1: left - 26 * scale, y1: rim, x2: left, y2: floor },
          { x1: left, y1: floor, x2: right, y2: floor },
          { x1: right + 26 * scale, y1: rim, x2: right, y2: floor },
        ],
      };
    };

    const pour = (most: number) => {
      const here = pile.berries.filter((berry) => !berry.leaving).length;
      if (here > wanted.current) pile.remove(here - wanted.current);
      for (let i = 0; i < Math.min(most, wanted.current - here); i++) {
        pile.add(
          mouth.left + random() * (mouth.right - mouth.left),
          mouth.top - i * radius * 2.4,
          radius,
          Math.floor(random() * LOOKS),
          (random() - 0.5) * radius * 0.4,
        );
      }
    };

    const draw = () => {
      pen.setTransform(1, 0, 0, 1, 0, 0);
      pen.clearRect(0, 0, canvasEl.width, canvasEl.height);
      for (const berry of pile.berries) {
        const size = Math.max(0, berry.size);
        const cos = Math.cos(berry.turn) * size;
        const sin = Math.sin(berry.turn) * size;
        pen.setTransform(cos, sin, -sin, cos, berry.x * ratio, berry.y * ratio);
        const sprite = sprites[berry.look];
        pen.drawImage(sprite, -sprite.width / 2, -sprite.height / 2);
      }
    };

    const tick = () => {
      frame = 0;
      pour(POUR);
      pile.step();
      draw();
      if (visible && !pile.asleep) frame = requestAnimationFrame(tick);
    };

    /** Works out where the berries end up without showing the fall. */
    const settle = () => {
      for (let i = 0; i < 420 && !pile.asleep; i++) {
        pour(POUR);
        pile.step();
      }
      draw();
    };

    const start = () => {
      if (!visible) return;
      pile.wake();
      if (calm.matches) settle();
      else if (!frame) frame = requestAnimationFrame(tick);
    };
    nudge.current = start;

    pile = new Pile(measure(), 0);
    pile = new Pile(pile.world, radius * 0.085);
    let width = sceneEl.clientWidth;
    let height = sceneEl.clientHeight;
    start();

    const resize = new ResizeObserver(() => {
      if (sceneEl.clientWidth === width && Math.abs(sceneEl.clientHeight - height) < 90) return;
      width = sceneEl.clientWidth;
      height = sceneEl.clientHeight;
      const world = measure();
      pile = new Pile(world, radius * 0.085);
      if (calm.matches) start();
      else {
        settle();
        start();
      }
    });
    resize.observe(sceneEl);

    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    watch.observe(sceneEl);

    let last: { x: number; y: number } | undefined;
    const at = (event: PointerEvent) => {
      const box = sceneEl.getBoundingClientRect();
      return { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const stir = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || calm.matches) return;
      const now = at(event);
      if (last) {
        pile.push(now.x, now.y, radius * 3.2, (now.x - last.x) * 0.16, (now.y - last.y) * 0.16);
        if (!pile.asleep && !frame && visible) frame = requestAnimationFrame(tick);
      }
      last = now;
    };
    const toss = (event: PointerEvent) => {
      if (calm.matches || (event.target as Element).closest('label, a, button')) return;
      const { x, y } = at(event);
      pile.push(x, y, radius * 9, 0, -radius * 0.95);
      start();
    };
    sceneEl.addEventListener('pointermove', stir);
    sceneEl.addEventListener('pointerdown', toss);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      sceneEl.removeEventListener('pointermove', stir);
      sceneEl.removeEventListener('pointerdown', toss);
    };
  }, [scene, cart, street, canvas]);
}
