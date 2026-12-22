export interface Fix {
  found: string;
  fix: string;
}

/** Real problems found while testing this site. Newest last. */
export const fixes: readonly Fix[] = [
  {
    found: 'The font was heavier than the pages',
    fix: 'The typeface came as a 101 KB file. Keeping only the letters, weights and widths this site uses brought it to 42 KB.',
  },
  {
    found: 'Voice control couldn’t find the buttons in the sample page',
    fix: 'Their hidden names didn’t match the words on screen. Each name now starts with the visible text.',
  },
];
