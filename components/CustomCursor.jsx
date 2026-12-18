'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

export default function CustomCursor() {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!mounted) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let raf;
    let visible = false;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
      if (reducedMotion && ringRef.current) {
        ringX = mouseX;
        ringY = mouseY;
        ringRef.current.style.transform =
          `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      }
      if (!reducedMotion) raf = requestAnimationFrame(animate);
    };

    const onOver = (e) => {
      const hovering = !!e.target.closest?.(
        'a, button, input, textarea, select, label, [role="button"], [data-cursor="hover"]'
      );
      const ring = ringRef.current;
      if (!ring) return;
      ring.style.width = hovering ? '64px' : '32px';
      ring.style.height = hovering ? '64px' : '32px';
      ring.dataset.hovering = hovering ? 'true' : 'false';
      if (dotRef.current) {
        dotRef.current.dataset.hovering = hovering ? 'true' : 'false';
      }
    };

    const onLeave = () => setOpacity('0');
    const onEnter = () => visible && setOpacity('1');

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    document.documentElement.addEventListener('mouseleave', onLeave);
    document.documentElement.addEventListener('mouseenter', onEnter);
    if (!reducedMotion) raf = requestAnimationFrame(animate);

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
      <div
        ref={ringRef}
        style={{ zIndex: 2147483647, opacity: 0 }}
        className="custom-cursor-ring pointer-events-none fixed left-0 top-0 hidden h-8 w-8 rounded-full [@media(pointer:fine)]:block"
      >
        <span className="custom-cursor-orbit" />
        <span className="custom-cursor-crosshair custom-cursor-crosshair--horizontal" />
        <span className="custom-cursor-crosshair custom-cursor-crosshair--vertical" />
        <span className="custom-cursor-corner custom-cursor-corner--top-left" />
        <span className="custom-cursor-corner custom-cursor-corner--top-right" />
        <span className="custom-cursor-corner custom-cursor-corner--bottom-left" />
        <span className="custom-cursor-corner custom-cursor-corner--bottom-right" />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{ zIndex: 2147483647, opacity: 0 }}
        className="custom-cursor-dot pointer-events-none fixed left-0 top-0 hidden h-2 w-2 [@media(pointer:fine)]:block"
      />
    </>,
    document.body
  );
}