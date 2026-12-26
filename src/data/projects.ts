/** Built before or beside the marketing work. */
export const projects = [
  {
    name: 'PresAI',
    summary: 'Type a topic and it writes the outline, then the slides. You pick a theme, edit and present.',
    stack: 'Next.js, PostgreSQL, Zustand, Clerk, Stripe, Cloudinary',
    image: 'presai',
    alt: 'PresAI theme picker, with three sample slides beside a list of colour themes',
  },
  {
    name: 'InBlog',
    summary: 'A blog with sign-in, profiles, comments and likes, plus an admin dashboard to run it all.',
    stack: 'MongoDB, Express, React, Node.js',
    image: 'inblog',
    alt: 'InBlog search page, with filters on the left and article cards on the right',
  },
] as const;

export const otherProjects = [
  { name: 'Aivora', summary: 'A chatbot that reads your data and answers with charts. React, Node.js, Redis, Gemini.' },
  { name: 'EventLo', summary: 'Events and tasks for a team, synced live. Next.js, PostgreSQL, Socket.io, Stripe.' },
  { name: 'Kanso', summary: 'An offline habit and journal app for Android. Flutter, built with AI assistance.' },
] as const;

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
