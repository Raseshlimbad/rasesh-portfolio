export const site = {
  name: 'Rasesh Limbad',
  role: 'Freelance technical SEO consultant',
  city: 'Ahmedabad',
  country: 'India',
  /** Not public yet. Set it here and every contact link picks it up. */
  email: null as string | null,
  linkedin: 'https://www.linkedin.com/in/rasesh-limbad/',
  github: 'https://github.com/Raseshlimbad',
} as const;

export const navigation = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'About', href: '/about/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
] as const;
