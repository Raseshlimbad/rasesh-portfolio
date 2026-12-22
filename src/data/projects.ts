export interface Project {
  name: string;
  kind: string;
  summary: string;
  stack: string;
  art: 'slides' | 'chart' | 'board';
}

/** Short entries from the resume. Each needs a demo or real screenshots before launch. */
export const projects: readonly Project[] = [
  {
    name: 'PresAI',
    kind: 'AI presentation builder',
    summary: 'Writes a presentation from a prompt, then lets you edit it quickly.',
    stack: 'Next.js, PostgreSQL, Zustand, Clerk, Stripe, Cloudinary',
    art: 'slides',
  },
  {
    name: 'Aivora',
    kind: 'AI chatbot for data',
    summary: 'Reads your data and answers with charts, using Redis caching to keep responses quick.',
    stack: 'React, Node.js, Redis, Gemini API, PostgreSQL',
    art: 'chart',
  },
  {
    name: 'EventLo',
    kind: 'Event management platform',
    summary: 'Helps a team manage events and tasks together, with changes synced in real time.',
    stack: 'Next.js, Express, PostgreSQL, Socket.io, Redux, Stripe',
    art: 'board',
  },
];
