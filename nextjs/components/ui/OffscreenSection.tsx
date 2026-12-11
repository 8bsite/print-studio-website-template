'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** A <section> marked data-offscreen while it is off screen: its CSS pauses the looping animations then. */
export default function OffscreenSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-offscreen={offscreen ? '' : undefined} />;
}
