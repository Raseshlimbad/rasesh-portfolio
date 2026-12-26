export interface Layer {
  part: string;
  tools: string;
}

export interface Project {
  slug: 'presai' | 'inblog' | 'aivora' | 'eventlo' | 'kanso';
  name: string;
  summary: string;
  /** From what people see down to where the data lives. */
  layers: readonly Layer[];
  /** Describes the screenshot. Projects without one get a sketch. */
  alt?: string;
}

/** Built before or beside the marketing work. */
export const projects: readonly Project[] = [
  {
    slug: 'presai',
    name: 'PresAI',
    summary: 'Type a topic and it writes the outline, then the slides. You pick a theme, edit and present.',
    layers: [
      { part: 'Screen', tools: 'Next.js, Zustand' },
      { part: 'Sign-in and payments', tools: 'Clerk, Stripe' },
      { part: 'Pictures', tools: 'Cloudinary' },
      { part: 'Data', tools: 'PostgreSQL' },
    ],
    alt: 'PresAI theme picker, with three sample slides beside a list of colour themes',
  },
  {
    slug: 'inblog',
    name: 'InBlog',
    summary: 'A blog with sign-in, profiles, comments and likes, plus an admin dashboard to run it all.',
    layers: [
      { part: 'Screen', tools: 'React' },
      { part: 'Server', tools: 'Node.js, Express' },
      { part: 'Data', tools: 'MongoDB' },
    ],
    alt: 'InBlog search page, with filters on the left and article cards on the right',
  },
  {
    slug: 'aivora',
    name: 'Aivora',
    summary: 'A chatbot that reads your data and answers with charts.',
    layers: [
      { part: 'Screen', tools: 'React' },
      { part: 'Server', tools: 'Node.js' },
      { part: 'AI model', tools: 'Gemini' },
      { part: 'Fast memory', tools: 'Redis' },
    ],
  },
  {
    slug: 'eventlo',
    name: 'EventLo',
    summary: 'Events and tasks for a team, synced live.',
    layers: [
      { part: 'Screen', tools: 'Next.js' },
      { part: 'Live updates', tools: 'Socket.io' },
      { part: 'Payments', tools: 'Stripe' },
      { part: 'Data', tools: 'PostgreSQL' },
    ],
  },
  {
    slug: 'kanso',
    name: 'Kanso',
    summary: 'A habit and journal app for Android that works without internet. Built with AI assistance.',
    layers: [
      { part: 'Screen', tools: 'Flutter' },
      { part: 'Data', tools: 'On the phone' },
    ],
  },
];

export const path = [
  {
    when: '2021 to 2025',
    what: 'B.E. in Information Technology',
    where: 'Government Engineering College, Gandhinagar',
  },
  { when: '2024', what: 'Web development intern', where: 'TatvaSoft' },
  { when: '2025', what: 'Full-stack development', where: 'Codage Habitation' },
  { when: 'July 2026 to now', what: 'SEO and digital marketing', where: 'VGD Technologies' },
] as const;
