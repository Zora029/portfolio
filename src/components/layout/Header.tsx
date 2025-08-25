'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

import Menu from './Menu';
import { IconHex, IconLogo } from '@components/icons';
import { navLinks } from '@/constants';
import { useScrollDirection } from '@/hooks';
import Reveal from '../animations/Reveal';

const Header = () => {
  const scrollDirection = useScrollDirection({ initialDirection: 'down' });
  const [scrolledToTop, setScrolledToTop] = useState(true);

  const handleScroll = () => {
    setScrolledToTop(window.scrollY < 50);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`pointer-events-auto fixed top-0 z-[11] flex h-nav w-full select-auto items-center justify-between bg-header px-[50px] py-0 filter-none backdrop-blur-md transition-all duration-250 ease-easing tabletL:px-6 desktopS:px-10 ${scrollDirection === 'up' && !scrolledToTop && 'h-nav-scroll translate-y-0 shadow-[0_10px_30px_-10px_var(--navy-shadow)]'} ${scrollDirection === 'down' && !scrolledToTop && 'h-nav-scroll -translate-y-[var(--nav-scroll-height)] shadow-[0_10px_30px_-10px_var(--navy-shadow)]'}`}
    >
      <nav className="relative z-[12px] flex w-full items-center justify-between font-mono text-lightestslate">
        {/* Logo */}
        <Reveal fading="fade">
          <div className="flexCenter">
            <Link
              href="/"
              className="group relative z-[1] h-[42px] w-[42px] text-green transition-all duration-250 ease-easing hover:-translate-x-[4px] hover:-translate-y-[4px] hover:outline-0 "
              aria-label="home"
            >
              <div className="absolute left-0 top-0 z-[-1] transition-all duration-250 ease-easing group-hover:translate-x-[4px] group-hover:translate-y-[3px]">
                <IconHex />
              </div>
              <div className="relative z-[1]">
                <IconLogo
                  svgProps={{
                    className:
                      'fill-none select-none transition-all duration-250 ease-easing',
                  }}
                  polygonProps={{ className: 'fill-navy' }}
                />
              </div>
            </Link>
          </div>
        </Reveal>

        <div className="flex items-center tabletL:hidden">
          <ol className="flexBetween m-0 list-none p-0">
            {navLinks.map(({ url, name }, i) => (
              <Reveal key={i} transitionDelay={i * 0.1} fading="fadedown">
                <li key={i} className="relative mx-[5px] my-0 text-xs">
                  <Link href={url} className="p-[10px]">
                    <span className="mr-[5px] text-xxs text-green">
                      {'0' + (i + 1) + '.'}
                    </span>
                    {name}
                  </Link>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal transitionDelay={navLinks.length * 0.1} fading="fadedown">
            <a
              className="smallButton ml-4 text-xs"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </Reveal>
        </div>

        {/* Menu */}
        <Menu isScrollDown={scrollDirection === 'down' && !scrolledToTop} />
      </nav>
    </header>
  );
};

export default Header;
