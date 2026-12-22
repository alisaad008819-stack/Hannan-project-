import { useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import postImage from '../assets/service-post-production.jpg';

export function BeforeAfterSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(50);
  const [width, setWidth] = useState(800);
  const draggingRef = useRef(false);

  useEffect(() => {
    const sync = () => {
      if (containerRef.current) setWidth(containerRef.current.clientWidth);
    };
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPct(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (draggingRef.current) update(e.clientX);
    };
    const onUp = () => { draggingRef.current = false; };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [update]);

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        draggingRef.current = true;
        update(e.clientX);
      }}
      className="relative overflow-hidden border hairline aspect-[16/9] cursor-ew-resize bg-obsidian select-none touch-pan-y"
    >
      <img src={postImage} alt="Final graded cinema frame" className="w-full h-full object-cover pointer-events-none" />
      <div className="absolute inset-y-0 left-0 overflow-hidden border-r border-brass" style={{ width: `${pct}%` }}>
        <img
          src={postImage}
          alt="Flat ungraded RAW/Log reference"
          className="h-full object-cover pointer-events-none max-w-none"
          style={{ width: `${width}px`, filter: 'saturate(0.28) contrast(0.76) brightness(1.06)' }}
        />
      </div>
      <div
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-obsidian/90 border border-brass flex items-center justify-center text-brass pointer-events-none z-10"
        style={{ left: `${pct}%` }}
      >
        <MoveHorizontal className="w-4 h-4" />
      </div>
      <span className="absolute top-4 left-4 text-[10px] tracking-[0.22em] uppercase bg-obsidian/80 border hairline px-3 py-1 text-stone pointer-events-none z-10">
        RAW / Log
      </span>
      <span className="absolute top-4 right-4 text-[10px] tracking-[0.22em] uppercase bg-obsidian/80 border hairline-brass px-3 py-1 text-brass pointer-events-none z-10">
        Cinema Grade
      </span>
    </div>
  );
}
