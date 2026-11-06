export const SITE = {
  name: 'Nolan McCleary',
  title: 'Nolan McCleary',
  description: 'Nolan McCleary — firmware, signal processing, and the occasional shitpost.',
  tagline: 'I\'m broadly interested in solving interesting problems, often though not always in the physical world, through efficient implementation on real hardware. I studied electrical engineering at the University of British Columbia, where I focused on communications systems, signal processing, and ML. When I find something interesting I sometimes write about it on here or otherwise link the project. Outside of the stuff that gets put on this website I like to run, lift, or do anything that involves a bike or skis.' ,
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
