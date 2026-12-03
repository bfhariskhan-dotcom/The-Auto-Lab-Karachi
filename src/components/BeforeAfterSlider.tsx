import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BrandImage } from './BrandImage';

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-3">
      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#121212] select-none">
        <BrandImage
          src={afterUrl}
          alt={`${title} after workshop care`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <BrandImage
            src={beforeUrl}
            alt={`${title} initial inspection`}
            className="w-full h-full object-cover"
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#e3262e] shadow-lg pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#e3262e] text-white flex items-center justify-center shadow-md border border-white/30">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        <div className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-wider bg-black/75 text-white px-2.5 py-1 rounded">
          Inspection
        </div>
        <div className="absolute bottom-3 right-3 text-[11px] font-semibold uppercase tracking-wider bg-black/75 text-white px-2.5 py-1 rounded">
          Completed Bay
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after workshop inspection"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}
