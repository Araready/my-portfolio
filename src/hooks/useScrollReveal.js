import { useEffect, useRef } from 'react';

// pass a CSS class to add when element becomes visible
export default function useScrollReveal(className = 'visible') {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add(className);
          observer.unobserve(element); // stop watching once visible
        }
      },
      { threshold: 0.1 } // triggers when 10% of element is visible
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [className]);

  return ref;
}