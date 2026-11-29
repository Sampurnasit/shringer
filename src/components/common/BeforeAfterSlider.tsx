'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
  description?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title,
  description,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-luxury border border-pink-blush">
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative w-full h-80 sm:h-96 md:h-[420px] rounded-xl overflow-hidden cursor-ew-resize select-none bg-pink-blush/30"
      >
        {/* After Image (Full Background) */}
        <Image
          src={afterImage}
          alt={`After: ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
        />

        {/* Before Image (Clipped Left Layer) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <div className="relative w-full h-full min-w-[320px] sm:min-w-[600px] md:min-w-[800px]">
            <Image
              src={beforeImage}
              alt={`Before: ${title}`}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Draggable Divider Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="w-10 h-10 rounded-full bg-pink-burgundy text-pink-rose border-2 border-white flex items-center justify-center shadow-lg -ml-4.5">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 bg-pink-burgundy/85 backdrop-blur-md text-pink-blush text-xs px-3 py-1 rounded-full font-semibold">
          BEFORE
        </div>
        <div className="absolute top-4 right-4 bg-pink-primary text-white text-xs px-3 py-1 rounded-full font-semibold shadow-sm">
          AFTER
        </div>
      </div>

      {/* Caption info */}
      <div className="mt-4 text-center">
        <h4 className="font-serif text-lg font-bold text-pink-burgundy">{title}</h4>
        {description && <p className="text-xs text-pink-muted mt-1">{description}</p>}
        <p className="text-[11px] text-pink-muted mt-2 italic">
          Drag the center handle horizontally to compare transformation
        </p>
      </div>
    </div>
  );
}
