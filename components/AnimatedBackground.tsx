'use client';

import React, { useEffect, useRef, useState } from 'react';

export function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bars, setBars] = useState<{ baseHeight: number; index: number }[]>([]);

  useEffect(() => {
    const numBars = 23;
    const centerIndex = Math.floor(numBars / 2);
    const newBars = [];

    for (let i = 0; i < numBars; i++) {
      const dist = Math.abs(i - centerIndex);
      const normDist = dist / centerIndex;
      const baseHeight = 22 + Math.pow(normDist, 1.4) * 68;
      newBars.push({ baseHeight, index: i });
    }
    setBars(newBars);
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 flex items-end justify-center pb-0 gap-0 w-full overflow-hidden opacity-80"
    >
      {bars.map((b, i) => (
        <AnimatedBar key={i} baseHeight={b.baseHeight} index={b.index} />
      ))}
    </div>
  );
}

function AnimatedBar({ baseHeight, index }: { baseHeight: number; index: number }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    let start = Date.now();
    let animationFrameId: number;

    const animate = () => {
      const now = Date.now();
      const time = (now - start) * 0.001;

      const wave = Math.sin(time * 1.2 + index * 0.25) * 2;
      el.style.height = `${baseHeight + wave}%`;

      const pulse = Math.sin(time * 1.5 + index * 0.15) * 0.05;
      el.style.opacity = `${0.8 + pulse}`;

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [baseHeight, index]);

  return (
    <div
      ref={barRef}
      className="flex-1 w-full transition-transform origin-bottom border-x border-black/60"
      style={{
        height: `${baseHeight}%`,
        background: 'linear-gradient(to top, #020617 0%, #064e3b 20%, #10b981 40%, #ffffff 55%, #3b82f6 75%, transparent 100%)',
      }}
    />
  );
}
