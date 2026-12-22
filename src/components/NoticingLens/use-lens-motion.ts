import type { FaultId } from '@/data/faults';
import { useCallback, useEffect, useRef } from 'react';

/** Share of the remaining distance covered in one 60 Hz frame. */
const FOLLOW = 0.28;
const FRAME_MS = 1000 / 60;

interface Point {
  x: number;
  y: number;
}

/**
 * Moves the lens. Positions live in refs and go straight to the elements, because
 * rendering React sixty times a second would cost far more than two transforms.
 */
export function useLensMotion() {
  const stage = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const position = useRef<Point>({ x: 0, y: 0 });
  const target = useRef<Point>({ x: 0, y: 0 });
  const frame = useRef(0);
  const moved = useRef(false);

  /** Transforms only: the browser moves two finished layers and repaints nothing. */
  const draw = useCallback(() => {
    const { x, y } = position.current;
    if (lens.current) lens.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (source.current) source.current.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
  }, []);

  const jumpTo = useCallback(
    (point: Point) => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      target.current = point;
      position.current = point;
      draw();
    },
    [draw],
  );

  const glideTo = useCallback(
    (point: Point) => {
      moved.current = true;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        jumpTo(point);
        return;
      }
      target.current = point;
      if (frame.current) return;

      let last = performance.now();
      const step = (now: number) => {
        // Scaled by elapsed time, so it feels the same at 60 and 120 Hz.
        const elapsed = Math.min(Math.max(now - last, 1), 50);
        const share = 1 - (1 - FOLLOW) ** (elapsed / FRAME_MS);
        last = now;

        const { x, y } = position.current;
        const dx = target.current.x - x;
        const dy = target.current.y - y;
        const arrived = Math.abs(dx) + Math.abs(dy) < 0.3;
        position.current = arrived ? target.current : { x: x + dx * share, y: y + dy * share };
        draw();
        frame.current = arrived ? 0 : requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [draw, jumpTo],
  );

  /** Where the lens has to be to show one fault's code in full. */
  const codeCentre = useCallback((id: FaultId): Point | null => {
    const layer = source.current?.getBoundingClientRect();
    const code = source.current?.querySelector(`[data-code='${id}']`)?.getBoundingClientRect();
    if (!layer || !code) return null;
    return {
      x: code.left - layer.left + code.width / 2,
      y: code.top - layer.top + code.height / 2,
    };
  }, []);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry || !source.current) return;
      const { width, height } = entry.contentRect;
      source.current.style.width = `${width}px`;
      source.current.style.height = `${height}px`;
      // Parked on the heading, so the code underneath is already showing.
      const start = moved.current ? null : codeCentre('heading');
      if (start) jumpTo(start);
      if (lens.current) lens.current.dataset.ready = '';
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [codeCentre, jumpTo]);

  return { stage, lens, source, glideTo, codeCentre };
}
