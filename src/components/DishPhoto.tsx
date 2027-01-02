import { useRef, type ComponentPropsWithoutRef } from 'react';
import { useInView } from 'framer-motion';

// Native lazy loading can fetch the entire menu several screens early.
export function DishPhoto({ src, ...props }: ComponentPropsWithoutRef<'img'>) {
  const ref = useRef<HTMLImageElement>(null);
  const nearby = useInView(ref, { once: true, margin: '160px' });
  return <img {...props} ref={ref} src={nearby || !('IntersectionObserver' in window) ? src : undefined} />;
}
