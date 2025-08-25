import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        darknavy: '#020c1b',
        navy: '#0a192f',
        lightnavy: '#112240',
        lightestnavy: '#233554',
        navyshadow: 'rgba(2, 12, 27, 0.7)',
        darkslate: '#495670',
        slate: '#8892b0',
        lightslate: '#a8b2d1',
        lightestslate: '#ccd6f6',
        white: '#e6f1ff',
        green: '#64ffda',
        greentint: 'rgba(100, 255, 218, 0.1)',
        pink: '#f57dff',
        blue: '#57cbff',
        header: 'rgba(10, 25, 47, 0.85)',
      },
      fontFamily: {
        sans: [
          'Calibre',
          'Inter',
          'San Francisco',
          'SF Pro Text',
          'apple-system',
          'system-ui',
          'sans-serif',
        ],
        mono: ['SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', 'monospace'],
      },
      fontSize: {
        xxs: '12px',
        xs: '13px',
        sm: '14px',
        md: '16px',
        lg: '18px',
        xl: '20px',
        xxl: '22px',
        heading: '32px',
      },
      borderRadius: {
        base: '4px',
      },
      height: {
        nav: '100px',
        'nav-scroll': '70px',
        tab: '42px',
      },
      width: {
        tab: '120px',
        hamburger: '30px',
      },
      screens: {
        mobileS: { max: '330px' },
        mobileM: { max: '400px' },
        mobileL: { max: '480px' },
        tabletS: { max: '600px' },
        tabletL: { max: '768px' },
        desktopXS: { max: '900px' },
        desktopS: { max: '1080px' },
        desktopM: { max: '1200px' },
        desktopL: { max: '1400px' },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      transitionDuration: {
        250: '250ms',
      },
      transitionTimingFunction: {
        easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
      },
    },
  },
  plugins: [],
};
export default config;
