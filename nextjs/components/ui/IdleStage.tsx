'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening stage: marked is-idle while it is off screen, so its CSS can pause the looping animations. */
export default function IdleStage(props: ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null);
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setIdle(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} {...props} className={idle ? 'op-stage is-idle' : 'op-stage'} />;
}
