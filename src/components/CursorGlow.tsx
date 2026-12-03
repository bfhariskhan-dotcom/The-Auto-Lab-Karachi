import { useEffect, useState } from 'react';

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -600, y: -600 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    setEnabled(true);
    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
        style={{
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(227, 38, 46, 0.14), rgba(255, 65, 72, 0.04) 35%, transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 w-7 h-7 rounded-full border border-[#ff4148]/60 shadow-[0_0_12px_rgba(227,38,46,0.4)] transition-transform duration-100 ease-out"
        style={{
          transform: `translate3d(${pos.x - 14}px, ${pos.y - 14}px, 0)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 w-1.5 h-1.5 rounded-full bg-[#ff4148]"
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
      />
    </>
  );
}
