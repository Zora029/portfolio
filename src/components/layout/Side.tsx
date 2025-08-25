import React from 'react';
import Reveal from '../animations/Reveal';
import { navLinks } from '@/constants';

type Props = {
  children: React.ReactNode;
  orientation: 'left' | 'right';
};

const Side = (props: Props) => {
  const { children, orientation } = props;
  return (
    <Reveal
      fading="fade"
      transitionDelay={0.1 * (navLinks.length + 10)}
      className={`fixed bottom-0 z-10 w-10 text-lightslate tabletL:hidden ${orientation === 'left' ? 'left-10 right-auto desktopS:left-5' : 'left-auto right-10 desktopS:right-5'}`}
    >
      {children}
    </Reveal>
  );
};

export default Side;
