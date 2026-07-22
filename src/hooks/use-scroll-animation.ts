import { useEffect, useRef, useState } from 'react';

export const useScrollAnimation = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = ref.current;
    if (!currentRef) return;

    // .animate-on-scroll is opaque by default (see global.css) so content
    // is never hidden behind hydration delay, slow networks, or missing JS.
    // Only arm the hidden state once this effect has actually run, then
    // reveal it the same way regardless of how long that takes.
    currentRef.style.opacity = '0';

    const reveal = () => {
      currentRef.style.opacity = '';
      setIsVisible(true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
        }
      },
      {
        threshold,
        rootMargin: '50px',
      }
    );

    observer.observe(currentRef);

    // Safety net: very tall sections can sit in the viewport without ever
    // crossing the intersection threshold (visible px / total height stays
    // below it), which would otherwise leave real content stuck hidden.
    const fallback = window.setTimeout(reveal, 1500);

    return () => {
      observer.unobserve(currentRef);
      window.clearTimeout(fallback);
    };
  }, [threshold]);

  return { ref, isVisible };
};
