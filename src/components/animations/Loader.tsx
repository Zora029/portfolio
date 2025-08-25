'use client';

import { useState, useEffect } from 'react';
import anime from 'animejs';
import { IconLoader } from '@/components/icons';

type Props = {
  finishLoading: () => void;
};

const Loader = ({ finishLoading }: Props) => {
  const [isMounted, setIsMounted] = useState(false);

  const animate = () => {
    const loader = anime.timeline({
      complete: () => finishLoading(),
    });

    loader
      .add({
        targets: '#logo path',
        delay: 300,
        duration: 1500,
        easing: 'easeInOutQuart',
        strokeDashoffset: [anime.setDashoffset, 0],
      })
      .add({
        targets: '#logo #B',
        duration: 700,
        easing: 'easeInOutQuart',
        opacity: 1,
      })
      .add({
        targets: '#logo',
        delay: 500,
        duration: 300,
        easing: 'easeInOutQuart',
        opacity: 0,
        scale: 0.1,
      })
      .add({
        targets: '.loader',
        duration: 200,
        easing: 'easeInOutQuart',
        opacity: 0,
        zIndex: -1,
      });
  };

  useEffect(() => {
    const timeout = setTimeout(() => setIsMounted(true), 10);
    animate();
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flexCenter fixed bottom-0 left-0 right-0 top-0 z-[99] h-full w-full bg-darknavy">
      <div
        className={`w-max max-w-[100px] transition-all duration-250 ease-easing ${isMounted ? 'opacity-100' : 'opacity-0'}`}
      >
        <IconLoader className="mx-auto my-0 block h-full w-full select-none fill-none" />
      </div>
    </div>
  );
};

export default Loader;
