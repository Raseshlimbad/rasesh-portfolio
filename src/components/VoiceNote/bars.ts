/** One day is 6 units wide: a 4-unit bar and a gap. */
export const DAY = 6;
export const HEIGHT = 240;

/** Mirrored bars, like a voice message. The full height of a bar is its value. */
export function barsPath(values: readonly number[]) {
  const top = Math.max(...values);
  return values
    .map((value, day) => {
      const height = Math.max(2, (value / top) * HEIGHT);
      return `M${day * DAY} ${((HEIGHT - height) / 2).toFixed(1)}h4v${height.toFixed(1)}h-4z`;
    })
    .join('');
}

export function weeks(values: readonly number[]) {
  const sums: number[] = [];
  for (let day = 0; day + 7 <= values.length; day += 7) {
    sums.push(values.slice(day, day + 7).reduce((sum, value) => sum + value, 0));
  }
  return sums;
}
