import { useEffect, useRef, useState } from 'react';

export const useScrollAnimation = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold,
        rootMargin: '50px',
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    // Safety net: very tall sections can sit in the viewport without ever
    // crossing the intersection threshold (visible px / total height stays
    // below it), which would otherwise leave real content stuck at
    // opacity: 0 forever. Reveal unconditionally after a short delay.
    const fallback = window.setTimeout(() => setIsVisible(true), 1500);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      window.clearTimeout(fallback);
    };
  }, [threshold]);

  return { ref, isVisible };
};
