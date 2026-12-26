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
    site: 'VGD Technologies',
    before: { value: 4668, when: 'July' },
    after: { value: 17227, when: '1 to 24 December' },
  },
  {
    what: 'Clicks from Google',
    site: 'VGD Technologies',
    before: { value: 170, when: 'July' },
    after: { value: 259, when: '1 to 24 December' },
  },
  {
    what: 'Pages in Google’s index',
    site: 'PinPoint',
    before: { value: 8, when: '10 November' },
    after: { value: 84, when: '21 December' },
  },
  {
    what: 'Times shown on Google',
    site: 'PinPoint',
    before: { value: 154, when: 'July' },
    after: { value: 4418, when: '1 to 24 December' },
  },
  {
    what: 'LinkedIn posts in 30 days',
    site: 'VGD Technologies',
    before: { value: 7, when: '3 months ago' },
    after: { value: 26, when: 'the last 30 days' },
  },
];

/** Times vgdtechnologies.com was shown on Google. December stops at the 24th. */
export const months = [
  { short: 'Jul', name: 'July', shown: 4668, clicks: 170 },
  { short: 'Aug', name: 'August', shown: 4302, clicks: 101 },
  { short: 'Sep', name: 'September', shown: 5313, clicks: 135 },
  { short: 'Oct', name: 'October', shown: 6531, clicks: 202 },
  { short: 'Nov', name: 'November', shown: 10029, clicks: 123 },
  { short: 'Dec', name: '1 to 24 December', shown: 17227, clicks: 259 },
] as const;

export const PER_BERRY = 100;
