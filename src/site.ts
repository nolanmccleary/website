export const SITE = {
  name: 'Nolan McCleary',
  title: 'Nolan McCleary',
  description: 'Nolan McCleary — firmware, signal processing, and the occasional shitpost.',
  tagline: 'Firmware & signal processing. I write code, and sometimes about it.',
  links: {
    github: 'https://github.com/nolanmccleary',
    linkedin: 'https://www.linkedin.com/in/nolan-mccleary-673516217/',
    email: 'mailto:nolancmccleary@gmail.com',
  },
};

export type Section = 'posts' | 'projects' | 'resume' | 'shitposts' | 'home';

export const ACCENT: Record<Section, string> = {
  posts: 'var(--yellow)',
  projects: 'var(--green)',
  resume: 'var(--cyan)',
  shitposts: 'var(--magenta)',
  home: 'var(--fg)',
};
