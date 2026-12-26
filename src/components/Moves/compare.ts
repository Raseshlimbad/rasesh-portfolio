export interface Part {
  text: string;
  /** Kept from the other address, or only in this one. */
  same: boolean;
}

/** Splits both addresses at slashes and hyphens and marks what they share, in order. */
export function compare(from: string, to: string): { from: Part[]; to: Part[] } {
  const a = from.split(/(?<=[/-])|(?=[/-])/);
  const b = to.split(/(?<=[/-])|(?=[/-])/);
  const shared = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      shared[i][j] = a[i] === b[j] ? shared[i + 1][j + 1] + 1 : Math.max(shared[i + 1][j], shared[i][j + 1]);
    }
  }
  const old: Part[] = [];
  const next: Part[] = [];
  const add = (parts: Part[], text: string, same: boolean) => {
    const last = parts.at(-1);
    if (last?.same === same) last.text += text;
    else parts.push({ text, same });
  };
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      add(old, a[i++], true);
      add(next, b[j++], true);
    } else if (j >= b.length || (i < a.length && shared[i + 1][j] >= shared[i][j + 1])) {
      add(old, a[i++], false);
    } else {
      add(next, b[j++], false);
    }
  }
  return { from: old, to: next };
}
