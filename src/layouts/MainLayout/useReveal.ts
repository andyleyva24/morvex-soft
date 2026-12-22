import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Cada sección y tarjeta aparece suavemente al entrar en pantalla.
export const useReveal = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash && document.querySelector(hash);
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.animate(
          [{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }],
          { duration: 700, easing: 'ease-out', fill: 'backwards' },
        );
        observer.unobserve(e.target);
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('main section > div, main article').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, hash]);
};
