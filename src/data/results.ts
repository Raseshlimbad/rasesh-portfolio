export interface Result {
  what: string;
  site: string;
  before: { value: number; when: string };
  after: { value: number; when: string };
}

/** Sources: Search Console exports, and the company's public LinkedIn page. */
export const results: readonly Result[] = [
  {
    what: 'Times shown on Google',
    site: 'VGD Technologies, software company',
    before: { value: 4668, when: 'in month 1' },
    after: { value: 17227, when: 'in 24 days of month 6' },
  },
  {
    what: 'Times shown on Google',
    site: 'PinPoint, GPS camera app',
    before: { value: 276, when: 'in the 34 days before I started' },
    after: { value: 4733, when: 'in my first 34 days' },
  },
  {
    what: 'Pages in Google',
    site: 'PinPoint',
    before: { value: 11, when: 'on the day I started' },
    after: { value: 84, when: 'after 24 days' },
  },
  {
    what: 'LinkedIn posts a month',
    site: 'VGD Technologies',
    before: { value: 7, when: 'in the month before I took over' },
    after: { value: 26, when: 'in my third month' },
  },
  {
    what: 'Clicks from Google',
    site: 'VGD Technologies',
    before: { value: 170, when: 'in month 1' },
    after: { value: 259, when: 'in 24 days of month 6' },
  },
];

/** What Google counted for vgdtechnologies.com, month by month. The last month is not finished. */
export const months = [
  { shown: 4668, clicks: 170 },
  { shown: 4302, clicks: 101 },
  { shown: 5313, clicks: 135 },
  { shown: 6531, clicks: 202 },
  { shown: 10029, clicks: 123 },
  { shown: 17227, clicks: 259 },
] as const;

export const lastMonthDays = 24;

export const monthName = (index: number) =>
  index === months.length - 1 ? `Month ${index + 1}, first ${lastMonthDays} days` : `Month ${index + 1}`;
