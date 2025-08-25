import { IFeatured, IJobs, IProject } from '@/constants/types';

export const locales = ['en', 'fr'];

export const email = 'brittany.chiang@gmail.com';

export const socialMedia = [
  {
    name: 'GitHub',
    url: 'https://github.com/bchiang7',
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/bchiang7',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/bchiang7',
  },
  {
    name: 'Linkedin',
    url: 'https://www.linkedin.com/in/bchiang7',
  },
  {
    name: 'Codepen',
    url: 'https://codepen.io/bchiang7',
  },
];

export const navLinks = [
  {
    name: 'About',
    url: '/#about',
  },
  {
    name: 'Experience',
    url: '/#jobs',
  },
  {
    name: 'Work',
    url: '/#projects',
  },
  {
    name: 'Contact',
    url: '/#contact',
  },
];

export const colors = {
  green: '#64ffda',
  navy: '#0a192f',
  darkNavy: '#020c1b',
};

export const jobs: IJobs[] = [
  {
    title: 'FullStack Developer',
    company: 'ARTEC',
    location: 'Antananarivo, Madagascar',
    date: 'September - December 2023',
    url: 'https://www.artec.mg/',
    tasks: [
      'Deliver high-quality, robust production code for a diverse array of projects for clients including Harvard Business School, Everytown for Gun Safety, Pratt Institute, Koala Health, Vanderbilt University, The 19th News, and more',
      'Work alongside creative directors to lead the research, development, and architecture of technical solutions to fulfill business requirements',
      'Collaborate with designers, project managers, and other engineers to transform creative concepts into production realities for clients and stakeholders',
      'Provide leadership within engineering department through close collaboration, knowledge shares, and mentorship',
    ],
  },
];

export const featured: IFeatured[] = [
  {
    title: 'Bon Appetit',
    cover: '/BonAppetitCover.png',
    github: 'https://github.com/bchiang7/spotify-profile',
    tech: ['React', 'TypeScript', 'Tailwind', 'Express', 'Sequelize'],
    description: [
      'A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks, and detailed audio information about each track. Create and save new playlists of recommended tracks based on your existing playlists and more.',
    ],
  },
  {
    title: 'Airbnb Clone',
    cover: '/BonAppetitCover.png',
    github: 'https://github.com/bchiang7/spotify-profile',
    cta: 'https://www.newline.co/courses/build-a-spotify-connected-app',
    tech: ['React', 'TypeScript', 'Tailwind', 'Express', 'Sequelize'],
    description: [
      'A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks, and detailed audio information about each track. Create and save new playlists of recommended tracks based on your existing playlists and more.',
    ],
  },
];

export const projects: IProject[] = [
  {
    title: 'Bon Appetit',
    github: 'https://github.com/bchiang7/spotify-profile',
    external: 'https://github.com/bchiang7/spotify-profile',
    tech: ['React', 'TypeScript', 'Tailwind', 'Express', 'Sequelize'],
    description: [
      'A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks, and detailed audio information about each track. Create and save new playlists of recommended tracks based on your existing playlists and more.',
    ],
  },
  {
    title: 'Airbnb Clone',
    github: 'https://github.com/bchiang7/spotify-profile',
    tech: ['React', 'TypeScript', 'Tailwind', 'Express', 'Sequelize'],
    description: [
      'A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played tracks, and detailed audio information about each track. Create and save new playlists of recommended tracks based on your existing playlists and more.',
    ],
  },
];

export const srConfig = (delay = 200, viewFactor = 0.25) => ({
  origin: 'bottom',
  distance: '20px',
  duration: 500,
  delay,
  rotate: { x: 0, y: 0, z: 0 },
  opacity: 0,
  scale: 1,
  easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
  mobile: true,
  reset: false,
  useDelay: 'always',
  viewFactor,
  viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
});

export const navDelay = 1;
export const loaderDelay = 2;

export const KEY_CODES = {
  ARROW_LEFT: 'ArrowLeft',
  ARROW_LEFT_IE11: 'Left',
  ARROW_RIGHT: 'ArrowRight',
  ARROW_RIGHT_IE11: 'Right',
  ARROW_UP: 'ArrowUp',
  ARROW_UP_IE11: 'Up',
  ARROW_DOWN: 'ArrowDown',
  ARROW_DOWN_IE11: 'Down',
  ESCAPE: 'Escape',
  ESCAPE_IE11: 'Esc',
  TAB: 'Tab',
  SPACE: ' ',
  SPACE_IE11: 'Spacebar',
  ENTER: 'Enter',
};
