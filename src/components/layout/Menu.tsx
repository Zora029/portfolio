'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { navLinks } from '@/constants';
import { useOnClickOutside } from '@/hooks';

const Menu = ({ isScrollDown }: { isScrollDown: boolean }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const wrapperRef = useRef(null);
  useOnClickOutside(wrapperRef, () => setMenuOpen(false));

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const onResize = () => {
    if (window.innerWidth > 768) {
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener('resize', onResize);
    isScrollDown && setMenuOpen(false);
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [isScrollDown]);

  return (
    <div className="block md:hidden">
      <div ref={wrapperRef} className="wrapper">
        {/* <!-- Hamburger Toggle BTN --> */}
        <button
          aria-controls="sidebar"
          onClick={(e) => {
            e.stopPropagation();
            toggleMenu();
          }}
          className="relative z-10 -mr-[15px] border-0 bg-transparent p-[15px] normal-case text-inherit transition-all duration-150 ease-linear md:hidden"
        >
          <span className="relative block h-6 w-6 cursor-pointer">
            <span className="absolute right-0 h-full w-full">
              <span
                className={`relative left-0 top-0 my-1 block h-0.5 w-0 rounded-sm bg-green delay-[0] duration-200 ease-in-out ${
                  !menuOpen && '!w-full delay-300'
                }`}
              ></span>
              <span
                className={`relative left-0 top-0 my-1 block h-0.5 w-0 rounded-sm bg-green delay-150 duration-200 ease-in-out ${
                  !menuOpen && 'delay-400 !w-full'
                }`}
              ></span>
              <span
                className={`relative left-0 top-0 my-1 block h-0.5 w-0 rounded-sm bg-green delay-200 duration-200 ease-in-out ${
                  !menuOpen && '!w-full delay-500'
                }`}
              ></span>
            </span>
            <span className="absolute right-0 h-full w-full rotate-45">
              <span
                className={`absolute left-2.5 top-0 block h-full w-0.5 rounded-sm bg-green delay-300 duration-200 ease-in-out ${
                  !menuOpen && '!h-0 !delay-[0]'
                }`}
              ></span>
              <span
                className={`delay-400 absolute left-0 top-2.5 block h-0.5 w-full rounded-sm bg-green duration-200 ease-in-out ${
                  !menuOpen && '!h-0 !delay-200'
                }`}
              ></span>
            </span>
          </span>
        </button>
        {/* <!-- Hamburger Toggle BTN --> */}

        <aside
          className={`flexCenter fixed bottom-0 right-0 top-0 z-[9] h-screen w-[min(75vw,400px)] bg-lightnavy px-[10px] py-[50px] shadow-[-10px_0px_30px_-15px_var(--navy-shadow)] outline-0 transition-all duration-250 ease-easing ${menuOpen ? 'visible translate-x-0' : 'translate-x-[100vw]'}`}
        >
          <nav className="flexBetween w-full flex-col text-center font-mono text-lightestslate">
            <ol className="m-0 w-full list-none p-0">
              {navLinks.map(({ url, name }, i) => (
                <li
                  key={i}
                  className="nav-link-li relative mx-auto mb-5 mt-0 text-[clamp(var(--fz-sm),4vw,var(--fz-lg))] tabletS:mb-[10px]"
                >
                  <Link
                    href={url}
                    onClick={toggleMenu}
                    className="link w-full p-5 pt-[3px]"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ol>

            <Link
              href="/resume.pdf"
              className="bigButton mx-auto mb-0 mt-[10%] w-max px-[50px] py-[18px]"
            >
              Resume
            </Link>
          </nav>
        </aside>
      </div>
    </div>
  );
};

export default Menu;
