/**
 * A small position-based simulation of round berries landing in a cart.
 * No library: a grid keeps the pair checks cheap, and the pile falls asleep
 * when nothing moves, so it costs nothing once it has settled.
 */

export interface Wall {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface Berry {
  x: number;
  y: number;
  px: number;
  py: number;
  r: number;
  look: number;
  turn: number;
  /** 1 while in the pile, falling to 0 as it is taken out. */
  size: number;
  leaving: boolean;
}

export interface World {
  width: number;
  /** The street. */
  ground: number;
  walls: Wall[];
  wallRadius: number;
}

const SUBSTEPS = 3;
/** Berries in the tray hold on to each other. On the street they roll apart. */
const GRIP_IN_TRAY = 0.35;
const GRIP_OUTSIDE = 0.02;

const NONE = -1;

export class Pile {
  berries: Berry[] = [];
  private still = 0;
  private first = new Int16Array(0);
  private next = new Int16Array(0);

  constructor(
    public world: World,
    private gravity: number,
  ) {}

  get asleep() {
    return this.still > 30;
  }

  wake() {
    this.still = 0;
  }

  add(x: number, y: number, r: number, look: number, push = 0) {
    this.berries.push({ x, y, px: x - push, py: y, r, look, turn: look * 1.7, size: 1, leaving: false });
    this.wake();
  }

  /** Takes out the newest berries first. */
  remove(count: number) {
    for (let i = this.berries.length - 1; i >= 0 && count > 0; i--) {
      if (this.berries[i].leaving) continue;
      this.berries[i].leaving = true;
      count--;
    }
    this.wake();
  }

  push(x: number, y: number, reach: number, dx: number, dy: number) {
    for (const berry of this.berries) {
      const away = Math.hypot(berry.x - x, berry.y - y);
      if (away > reach) continue;
      const force = 1 - away / reach;
      berry.px -= dx * force;
      berry.py -= dy * force;
      this.wake();
    }
  }

  step() {
    const { berries } = this;
    const limit = berries[0]?.r ?? 1;
    let moved = 0;

    for (const berry of berries) if (berry.leaving) berry.size -= 0.09;
    if (berries.some((berry) => berry.size <= 0)) this.berries = berries.filter((berry) => berry.size > 0);

    for (let n = 0; n < SUBSTEPS; n++) {
      for (const berry of this.berries) {
        const vx = clamp((berry.x - berry.px) * 0.996, limit);
        const vy = clamp((berry.y - berry.py) * 0.996 + this.gravity / (SUBSTEPS * SUBSTEPS), limit);
        berry.px = berry.x;
        berry.py = berry.y;
        berry.x += vx;
        berry.y += vy;
      }
      this.touchBerries();
      this.touchWorld();
    }

    for (const berry of this.berries) {
      const vx = berry.x - berry.px;
      berry.turn += (vx * SUBSTEPS) / berry.r;
      moved = Math.max(moved, Math.abs(vx), Math.abs(berry.y - berry.py));
    }
    this.still = moved < 0.045 && !this.berries.some((berry) => berry.leaving) ? this.still + 1 : 0;
  }

  private touchBerries() {
    const { berries } = this;
    if (berries.length < 2) return;
    const { walls, width, ground } = this.world;
    const trayLeft = Math.min(...walls.map((wall) => wall.x1));
    const trayRight = Math.max(...walls.map((wall) => wall.x1));

    // Each berry goes in a cell as wide as a berry, so only the cells next to it need checking.
    const cell = berries[0].r * 2.05;
    const columns = Math.ceil(width / cell) + 3;
    const rows = Math.ceil(ground / cell) + 3;
    if (this.first.length !== columns * rows) this.first = new Int16Array(columns * rows);
    if (this.next.length < berries.length) this.next = new Int16Array(berries.length * 2);
    const { first, next } = this;
    first.fill(NONE);
    const column = (x: number) => Math.max(1, Math.min(columns - 2, Math.floor(x / cell) + 1));
    const row = (y: number) => Math.max(1, Math.min(rows - 2, Math.floor(y / cell) + 1));

    for (let index = 0; index < berries.length; index++) {
      const berry = berries[index];
      const at = row(berry.y) * columns + column(berry.x);
      next[index] = first[at];
      first[at] = index;
    }

    for (let index = 0; index < berries.length; index++) {
      const a = berries[index];
      const middle = row(a.y) * columns + column(a.x);
      for (let down = -columns; down <= columns; down += columns) {
        for (let at = middle + down - 1; at <= middle + down + 1; at++) {
          for (let other = first[at]; other !== NONE; other = next[other]) {
            if (other > index)
              touch(a, berries[other], a.x > trayLeft && a.x < trayRight ? GRIP_IN_TRAY : GRIP_OUTSIDE);
          }
        }
      }
    }
  }

  private touchWorld() {
    const { width, ground, walls, wallRadius } = this.world;
    for (const berry of this.berries) {
      const { r } = berry;
      for (const wall of walls) {
        const wx = wall.x2 - wall.x1;
        const wy = wall.y2 - wall.y1;
        const along = Math.max(
          0,
          Math.min(1, ((berry.x - wall.x1) * wx + (berry.y - wall.y1) * wy) / (wx * wx + wy * wy)),
        );
        const dx = berry.x - (wall.x1 + wx * along);
        const dy = berry.y - (wall.y1 + wy * along);
        const gap = Math.hypot(dx, dy) || 0.01;
        const reach = r + wallRadius;
        if (gap >= reach) continue;
        berry.x += (dx / gap) * (reach - gap);
        berry.y += (dy / gap) * (reach - gap);
        berry.px += (berry.x - berry.px) * 0.25;
      }
      if (berry.y > ground - r) {
        berry.y = ground - r;
        berry.px += (berry.x - berry.px) * 0.12;
      }
      // The edges of the screen lean outwards a little, so nothing can stack up against them.
      const lean = Math.max(0, ground - r - berry.y) * 0.35;
      if (berry.x < r - lean) berry.x = r - lean;
      if (berry.x > width - r + lean) berry.x = width - r + lean;
    }
  }
}

function clamp(value: number, limit: number) {
  return Math.max(-limit, Math.min(limit, value));
}

/** Pushes two overlapping berries apart, and lets them drag each other along. */
function touch(a: Berry, b: Berry, grip: number) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const reach = a.r * a.size + b.r * b.size;
  const apart = dx * dx + dy * dy;
  if (apart >= reach * reach) return;
  const gap = Math.sqrt(apart) || 0.01;
  const nx = dx / gap;
  const ny = dy / gap;
  const half = (reach - gap) / 2;
  a.x -= nx * half;
  a.y -= ny * half;
  b.x += nx * half;
  b.y += ny * half;
  // Grip makes them heap up instead of flowing flat.
  const slide = (b.x - b.px - (a.x - a.px)) * -ny + (b.y - b.py - (a.y - a.py)) * nx;
  const drag = (slide * grip) / 2;
  a.x -= ny * drag;
  a.y += nx * drag;
  b.x += ny * drag;
  b.y -= nx * drag;
}
