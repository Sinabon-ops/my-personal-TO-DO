'use client';

import * as React from 'react';
import { useEffect } from 'react';

export default function ResizeHandle({ onResize }: { onResize: (deltaMinutes: number) => void }) {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowDown') {
        onResize(60);
      }
      if (event.key === 'ArrowUp') {
        onResize(-60);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onResize]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const startY = event.clientY;
    let lastMinutes = 0;
    const onMove = (moveEvent: PointerEvent) => {
      const deltaY = moveEvent.clientY - startY;
      const minutes = Math.round(deltaY / 60) * 60;
      const diff = minutes - lastMinutes;
      if (diff !== 0) {
        onResize(diff);
        lastMinutes = minutes;
      }
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-2 cursor-row-resize bg-primary/60"
      onPointerDown={handlePointerDown}
    />
  );
}
