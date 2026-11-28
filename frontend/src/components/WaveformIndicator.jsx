import React from 'react';

const BAR_HEIGHTS = ['h-3', 'h-6', 'h-9', 'h-5', 'h-10', 'h-7', 'h-4', 'h-8', 'h-5', 'h-3'];

export function WaveformIndicator({ active = false, tone = 'navy' }) {
  const activeColor = tone === 'emergency' ? 'bg-white' : 'bg-derash-emergency';
  const idleColor = tone === 'emergency' ? 'bg-white/40' : 'bg-derash-navy/25';

  return (
    <div className="flex h-12 items-end justify-center gap-1" aria-hidden="true">
      {BAR_HEIGHTS.map((heightClass, index) => (
        <span
          key={index}
          style={active ? { animationDelay: `${(index % 5) * 120}ms` } : undefined}
          className={`w-1 rounded-full ${heightClass} ${
            active ? `animate-wave-bar ${activeColor}` : idleColor
          }`}
        />
      ))}
    </div>
  );
}
