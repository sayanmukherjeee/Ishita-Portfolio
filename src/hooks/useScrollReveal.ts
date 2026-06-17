import { useEffect, useRef, RefObject } from 'react';

type RevealClass = 'reveal' | 'reveal-left' | 'reveal-right' | 'reveal-scale';

export function useScrollReveal<T extends HTMLElement>(
  revealClass: RevealClass = 'reveal',
  threshold = 0.15
): RefObject<T> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    element.classList.add(revealClass);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('visible');
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [revealClass, threshold]);

  return ref;
}

export function useStaggerReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    container.classList.add('stagger');
    const children = Array.from(container.children) as HTMLElement[];
    children.forEach((child) => child.classList.add('reveal'));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          children.forEach((child) => child.classList.add('visible'));
          observer.unobserve(container);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
