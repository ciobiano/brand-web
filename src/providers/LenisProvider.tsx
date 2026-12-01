"use client";

import { ReactLenis } from 'lenis/react';
import { ReactNode } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

// NOTE: not mounted anywhere. ScrollSmootherWrapper (src/app/layout.tsx) is the
// site's smooth-scroll engine; keep one. See the motion hand-off notes.

interface LenisProviderProps {
  children: ReactNode;
}

const LenisProvider = ({ children }: LenisProviderProps) => {
  return (
    <ReactLenis 
      root 
      options={{
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom smooth easing
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: !prefersReducedMotion(),
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      }}
    >
      {children}
    </ReactLenis>
  );
};

export default LenisProvider;
