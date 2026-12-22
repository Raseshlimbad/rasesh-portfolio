/** How long the lens must rest on a fault before it counts as noticed. */
const DWELL_MS = 160;
/** Share of the remaining distance covered in one 60 Hz frame. */
const FOLLOW = 0.28;
const FRAME_MS = 1000 / 60;

interface Point {
  x: number;
  y: number;
}

class NoticingLens extends HTMLElement {
  private stage!: HTMLElement;
  private lens!: HTMLElement;
  private source!: HTMLElement;
  private count!: HTMLElement;
  private faults: HTMLElement[] = [];

  private readonly found = new Set<string>();
  private readonly calm = matchMedia('(prefers-reduced-motion: reduce)');
  private position: Point = { x: 0, y: 0 };
  private target: Point = { x: 0, y: 0 };
  private frame = 0;
  private lastTime = 0;
  private dwell = 0;
  private hovered: HTMLElement | null = null;
  private touched = false;

  connectedCallback(): void {
    this.stage = this.querySelector('[data-stage]')!;
    this.lens = this.querySelector('[data-lens]')!;
    this.source = this.querySelector('[data-source]')!;
    this.count = this.querySelector('[data-count]')!;
    this.faults = [...this.stage.querySelectorAll<HTMLElement>('[data-fault]')];

    new ResizeObserver(([entry]) => {
      if (entry) this.resize(entry.contentRect.width, entry.contentRect.height);
    }).observe(this.stage);

    this.stage.addEventListener('pointermove', this.follow, { passive: true });
    this.stage.addEventListener('pointerleave', () => this.rest(null));
    for (const fault of this.faults) {
      fault.addEventListener('click', () => this.inspect(fault));
      fault.addEventListener('focus', () => {
        if (fault.matches(':focus-visible')) this.inspect(fault);
      });
    }
    this.querySelector('[data-show-all]')!.addEventListener('click', () => this.showAll());
  }

  private resize(width: number, height: number): void {
    this.source.style.setProperty('--stage-width', `${width}px`);
    this.source.style.setProperty('--stage-height', `${height}px`);
    if (this.touched) return;
    // Parked on the heading, so the code underneath is already showing.
    this.target = this.codeCentre('heading');
    this.position = { ...this.target };
    this.draw();
  }

  private readonly follow = (event: PointerEvent): void => {
    const box = this.stage.getBoundingClientRect();
    this.moveTo({ x: event.clientX - box.left, y: event.clientY - box.top });
    // A captured touch keeps its first target, so ask what is really below it.
    const below =
      event.pointerType === 'touch'
        ? document.elementFromPoint(event.clientX, event.clientY)
        : (event.target as Element);
    this.rest(below?.closest<HTMLElement>('[data-fault]') ?? null);
  };

  private rest(fault: HTMLElement | null): void {
    if (fault === this.hovered) return;
    this.hovered = fault;
    clearTimeout(this.dwell);
    if (fault) this.dwell = window.setTimeout(() => this.notice(fault), DWELL_MS);
  }

  private inspect(fault: HTMLElement): void {
    this.moveTo(this.codeCentre(fault.dataset.fault!));
    this.notice(fault);
  }

  /** Where the lens has to be to show one fault's code in full. */
  private codeCentre(id: string): Point {
    const layer = this.source.getBoundingClientRect();
    const code = this.source.querySelector(`[data-code='${id}']`)!.getBoundingClientRect();
    return {
      x: code.left - layer.left + code.width / 2,
      y: code.top - layer.top + code.height / 2,
    };
  }

  private notice(fault: HTMLElement): void {
    const id = fault.dataset.fault!;
    fault.dataset.found = '';
    this.found.add(id);
    for (const note of this.querySelectorAll<HTMLElement>('[data-note]')) {
      note.toggleAttribute('data-current', note.dataset.note === id);
    }
    this.report();
  }

  private showAll(): void {
    this.dataset.open = '';
    for (const fault of this.faults) {
      fault.dataset.found = '';
      this.found.add(fault.dataset.fault!);
    }
    this.report();
    const first = this.querySelector<HTMLElement>('[data-notes]')!;
    first.tabIndex = -1;
    first.focus({ preventScroll: true });
  }

  private report(): void {
    const total = this.faults.length;
    const message =
      this.found.size === total
        ? 'That’s all five. I’d fix every one of them.'
        : `You’ve noticed ${this.found.size} of ${total}.`;
    if (this.count.textContent !== message) this.count.textContent = message;
  }

  private moveTo(point: Point): void {
    this.touched = true;
    this.target = point;
    if (this.calm.matches) {
      this.position = { ...point };
      this.draw();
    } else if (!this.frame) {
      this.lastTime = performance.now();
      this.frame = requestAnimationFrame(this.step);
    }
  }

  private readonly step = (now: number): void => {
    // Scaled by elapsed time, so it feels the same at 60 and 120 Hz.
    const elapsed = Math.min(Math.max(now - this.lastTime, 1), 50);
    const share = 1 - (1 - FOLLOW) ** (elapsed / FRAME_MS);
    this.lastTime = now;

    const dx = this.target.x - this.position.x;
    const dy = this.target.y - this.position.y;
    const arrived = Math.abs(dx) + Math.abs(dy) < 0.3;
    this.position = arrived
      ? { ...this.target }
      : { x: this.position.x + dx * share, y: this.position.y + dy * share };

    this.draw();
    this.frame = arrived ? 0 : requestAnimationFrame(this.step);
  };

  /** Transforms only: the browser moves two finished layers and repaints nothing. */
  private draw(): void {
    const { x, y } = this.position;
    this.lens.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    this.source.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
  }
}

customElements.define('noticing-lens', NoticingLens);
