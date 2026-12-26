/**
 * Posts on the company's public LinkedIn page, counted on 26 December 2026
 * and grouped by age. LinkedIn shows rounded ages, so the edges are approximate.
 * `mine` marks the windows since Rasesh took the page over in October.
 */
export const postWindows = [
  { label: '5 months ago', posts: 5 },
  { label: '4 months ago', posts: 8 },
  { label: '3 months ago', posts: 7 },
  { label: '2 months ago', posts: 6, mine: true },
  { label: 'Last month', posts: 12, mine: true },
  { label: 'Last 30 days', posts: 26, mine: true },
] as const;

const post = (slug: string) => `https://www.linkedin.com/posts/vgd-technologies_${slug}`;

export const openings = [
  {
    text: 'A traveller sees a fare they like, taps confirm, then finds the supplier has changed the price.',
    about: 'Travel booking',
    href: post('make-the-booking-recoverable-activity-7539532426465894400-Jzg6'),
  },
  {
    text: 'A real estate feed can look healthy right up until the same listing appears twice.',
    about: 'Property data',
    href: post('test-the-listing-migration-activity-7539170121563648001-XP_M'),
  },
  {
    text: 'Some of the best moments in a project never make it into the launch recap.',
    about: 'Christmas thank you',
    href: post('merrychristmas-teamwork-companyculture-activity-7542069206171877376-ZWB3'),
  },
] as const;

/** PinPoint's LinkedIn page, 10 to 24 December 2026, from its own export. */
export const pinpointLaunch = { days: 15, videos: 12, shown: 642, clicks: 35, reactions: 60 };

export const videos = [
  { id: 'kdMLYqcQWH4', title: 'Document an accident scene' },
  { id: '7fouMqLsqDc', title: 'Log adventure travel' },
  { id: 'ixTeHpaiVYI', title: 'Monitor agriculture fields' },
  { id: 'XamjrC65Tyo', title: 'Monitor farms in India' },
  { id: 'iBHOMTT2RoM', title: 'Keep bird watching records' },
  { id: 'Kxaz4ZdcuSw', title: 'Track builder project progress' },
  { id: 'l2RlykFuhwY', title: 'Document campsites' },
  { id: 'MLTEKTdzVNc', title: 'Track community projects' },
  { id: '_D_mXXfWHtc', title: 'Track construction progress' },
  { id: '03zXr76ZMs0', title: 'Do contractor documentation' },
  { id: 'NBckNv0kNeU', title: 'Track crop growth' },
  { id: 'y7wuRqYFgvw', title: 'Keep a customer meeting log' },
] as const;

export const channels = [
  { name: 'YouTube', href: 'https://www.youtube.com/@thepinpointapp' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/getpinpointapp/' },
  { name: 'X', href: 'https://x.com/the_pinpointapp' },
  { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596233393007' },
] as const;
