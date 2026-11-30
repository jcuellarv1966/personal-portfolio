import { useEffect } from 'react';

/**
 * Muestra los elementos que coinciden con `selector` cuando entran en pantalla.
 * El respaldo por scroll solo revela lo que ya está visible, nunca todo de golpe.
 */
export function useReveal(selector = '.reveal', deps = []) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(selector));
    const show = (el) => el.classList.add('visible');

    if (!('IntersectionObserver' in window)) {
      elements.forEach(show);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          show(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    elements.forEach((el) => {
      if (!el.classList.contains('visible')) observer.observe(el);
    });

    const checkViewport = () => {
      elements
        .filter((el) => !el.classList.contains('visible'))
        .forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight - 40 && rect.bottom > 0) {
            show(el);
            observer.unobserve(el);
          }
        });
    };

    window.addEventListener('scroll', checkViewport, { passive: true });
    window.addEventListener('resize', checkViewport, { passive: true });
    checkViewport();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkViewport);
      window.removeEventListener('resize', checkViewport);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
