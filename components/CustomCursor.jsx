'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let raf;
    let visible = false;

    const setOpacity = (value) => {
      if (dotRef.current) dotRef.current.style.opacity = value;
      if (ringRef.current) ringRef.current.style.opacity = value;
    };

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // On first move, snap the ring to the mouse and reveal the cursor
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        setOpacity('1');
      }

      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(animate);
    };

    const onOver = (e) => {
      const hovering = !!e.target.closest?.(
        'a, button, input, textarea, select, label, [role="button"], [data-cursor="hover"]'
      );
      const ring = ringRef.current;
      if (!ring) return;
      ring.classList.toggle('w-16', hovering);
      ring.classList.toggle('h-16', hovering);
      ring.classList.toggle('w-9', !hovering);
      ring.classList.toggle('h-9', !hovering);
    };

    const onLeave = () => setOpacity('0');
    const onEnter = () => visible && setOpacity('1');

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(raf);
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <>
      {/* Trailing ring */}
      <div
        ref={ringRef}
        style={{ zIndex: 2147483647, opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 hidden h-9 w-9 rounded-full border-[1.5px] border-neutral-900 shadow-[0_0_0_1px_rgba(255,255,255,0.6)] transition-[width,height,opacity] duration-300 ease-out dark:border-white dark:shadow-[0_0_0_1px_rgba(0,0,0,0.5)] [@media(pointer:fine)]:block"
      />
      {/* Instant dot */}
      <div
        ref={dotRef}
        style={{ zIndex: 2147483647, opacity: 0 }}
        className="pointer-events-none fixed left-0 top-0 hidden h-4 w-4 rounded-full bg-neutral-900 shadow-[0_0_0_1px_rgba(255,255,255,0.8)] transition-opacity duration-300 dark:bg-white dark:shadow-[0_0_0_1px_rgba(0,0,0,0.6)] [@media(pointer:fine)]:block"
      />
    </>,
    document.body
  );
}