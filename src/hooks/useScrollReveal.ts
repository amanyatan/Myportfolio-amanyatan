import { useEffect } from 'react';

export const useScrollReveal = (dependency?: any) => {
  useEffect(() => {
    const observerOptions = {
      root: null,
      // Desktop pages are pinned (they open in place, they don't scroll up), so anything in the bottom quarter would
      // never reveal with the old -25% margin. Phones still scroll naturally, so they keep it.
      rootMargin: window.matchMedia('(min-width: 769px)').matches ? '0px' : '0px 0px -25% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [dependency]);
};
