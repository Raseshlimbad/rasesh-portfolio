export type Theme = 'light' | 'dark';

const THEME_KEY = 'theme';

/** What the browser's own bars take. The opening is the first thing they touch. */
const BAR: Record<Theme, string> = { light: '#ff5595', dark: '#3d0828' };

export const systemTheme = (): Theme => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export function chosenTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

export function setTheme(theme: Theme, keep = false) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => (meta.content = BAR[theme]));
  if (!keep) return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Storage can be switched off. The choice then lasts until the page is closed.
  }
}

/** Runs before the first paint, so the page never flashes in the wrong theme. */
export const themeScript = `(function(d,t){try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}d.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'})(document.documentElement)`;

export const themeColors = [
  { media: '(prefers-color-scheme: light)', color: BAR.light },
  { media: '(prefers-color-scheme: dark)', color: BAR.dark },
];
