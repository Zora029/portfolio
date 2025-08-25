'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

type Fading = 'fadeup' | 'fadedown' | 'fade';

type Props = {
  children: React.ReactNode;
  transitionDelay?: number;
  fading?: Fading;
  className?: string;
};

const Reveal = (props: Props) => {
  const {
    children,
    transitionDelay = 0,
    fading = 'fadeup',
    className = '',
  } = props;

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();

  const handleFading = (f: Fading): number => {
    switch (f) {
      case 'fade':
        return 0;
      case 'fadeup':
        return 20;
      case 'fadedown':
        return -20;

      default:
        return 20;
    }
  };

  useEffect(() => {
    if (isInView) {
      mainControls.start('visible');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: handleFading(fading) },
        visible: { opacity: 1, y: 0 },
      }}
      initial="hidden"
      animate={mainControls}
      transition={{
        duration: 0.5,
        easings: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
        delay: transitionDelay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
