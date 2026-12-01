import React, { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  threshold = 0.04,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  // Track whether element is currently above or below viewport when hidden
  const [position, setPosition] = useState('below');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 10 && rect.bottom > 10) {
      setVisible(true);
    } else if (rect.bottom <= 10) {
      setPosition('above');
    } else {
      setPosition('below');
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            // Set direction based on which edge the element exited from
            setPosition(entry.boundingClientRect.top < 0 ? 'above' : 'below');
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin: '-12px 0px -12px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const getHiddenClass = () => {
    if (direction === 'left') return 'reveal-left';
    if (direction === 'right') return 'reveal-right';
    if (direction === 'zoom') {
      return position === 'above' ? 'reveal-zoom-down' : 'reveal-zoom-up';
    }
    if (direction === 'blur') {
      return position === 'above' ? 'reveal-blur-down' : 'reveal-blur-up';
    }
    return position === 'above' ? 'reveal-down' : 'reveal-up';
  };

  const enterDelay = Math.min(delay, 240);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${enterDelay}ms` : '0ms' }}
      className={`reveal-base ${getHiddenClass()} ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
