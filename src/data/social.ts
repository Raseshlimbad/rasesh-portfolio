/**
 * Posts on the company's public LinkedIn page, counted on 26 December 2026
 * and grouped by age. LinkedIn shows rounded ages, so the edges are approximate.
 * `mine` marks the windows since Rasesh took the page over in October.
 */
export const postWindows = [
  { label: '3 months before me', posts: 5 },
  { label: '2 months before', posts: 8 },
  { label: '1 month before', posts: 7 },
  { label: 'My 1st month', posts: 6, mine: true },
  { label: 'My 2nd month', posts: 12, mine: true },
  { label: 'My 3rd month', posts: 26, mine: true },
] as const;

/** Opening lines of posts published in December 2026. */
export const openings = [
  {
    text: 'A traveller sees a fare they like, taps confirm, then finds the supplier has changed the price.',
    about: 'For travel companies',
  },
  {
    text: 'A real estate feed can look healthy right up until the same listing appears twice.',
    about: 'For property portals',
  },
  {
    text: 'Some of the best moments in a project never make it into the launch recap.',
    about: 'A thank you to the team',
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
