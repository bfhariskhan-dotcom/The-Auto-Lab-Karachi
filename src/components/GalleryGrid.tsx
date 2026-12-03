import { useEffect, useState } from 'react';
import { Expand, Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryMediaItem } from '../data/galleryMedia';
import { BrandImage } from './BrandImage';
import { MotionReveal } from './MotionReveal';

interface GalleryGridProps {
  limit?: number;
  showFilter?: boolean;
}

export function GalleryGrid({ limit, showFilter = false }: GalleryGridProps) {
  const [items, setItems] = useState<GalleryMediaItem[]>(GALLERY_ITEMS);
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/gallery/media.json', { cache: 'no-store' })
      .then(async (res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || !ct.includes('application/json')) return null;
        return res.json();
      })
      .then((json) => {
        if (!active || !Array.isArray(json) || json.length === 0) return;
        const valid = json.filter(
          (item): item is GalleryMediaItem =>
            Boolean(item && typeof item.src === 'string' && (item.type === 'image' || item.type === 'video'))
        );
        if (valid.length > 0) setItems(valid);
      })
      .catch(() => {
        // Fallback smoothly to bundled GALLERY_ITEMS
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    filter === 'all' ? items : items.filter((item) => item.type === filter);
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  const hasVideos = items.some((i) => i.type === 'video');

  function openLightbox(idx: number) {
    setActiveIndex(idx);
  }

  function closeLightbox() {
    setActiveIndex(null);
  }

  function showPrev() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + displayed.length) % displayed.length);
  }

  function showNext() {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % displayed.length);
  }

  const activeItem = activeIndex !== null ? displayed[activeIndex] : null;

  return (
    <div className="space-y-6">
      {showFilter && hasVideos && (
        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'image', 'video'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                filter === tab
                  ? 'bg-[#e3262e] text-white'
                  : 'bg-[#141414] border border-white/10 text-neutral-300 hover:border-white/30'
              }`}
            >
              {tab === 'all' ? 'All Media' : tab === 'image' ? 'Photos' : 'Short Videos'}
            </button>
          ))}
        </div>
      )}

      {/* Clean Captionless Media Grid — 2 cols on mobile, 4 on desktop (or 3 when full gallery) */}
      <div
        className={`grid grid-cols-2 ${
          limit ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
        } gap-3.5 sm:gap-5`}
      >
        {displayed.map((item, idx) => (
          <MotionReveal key={item.id || idx} delay={idx * 0.04}>
            <button
              type="button"
              onClick={() => openLightbox(idx)}
              aria-label={item.alt || `Open gallery item ${idx + 1}`}
              className="group relative block w-full aspect-[4/3] bg-[#121212] border border-white/10 hover:border-[#e3262e]/80 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(227,38,46,0.28)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#e3262e]"
            >
              {item.type === 'video' ? (
                <>
                  <video
                    src={item.src}
                    poster={item.poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#e3262e]/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <BrandImage
                    src={item.src}
                    alt={item.alt || 'The Auto Lab Workshop Gallery'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </>
              )}
            </button>
          </MotionReveal>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal for Photos & Short Videos */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close viewer"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-[#e3262e] text-white flex items-center justify-center transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {displayed.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous item"
                className="absolute left-3 sm:left-6 w-10 h-10 rounded-full bg-white/10 hover:bg-[#e3262e] text-white flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next item"
                className="absolute right-3 sm:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-[#e3262e] text-white flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-5xl w-full max-h-[85vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.type === 'video' ? (
              <video
                src={activeItem.src}
                poster={activeItem.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[82vh] w-auto max-w-full rounded-lg border border-white/15 bg-black"
              />
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.alt || 'Gallery view'}
                referrerPolicy="no-referrer"
                className="max-h-[82vh] w-auto max-w-full rounded-lg border border-white/15 object-contain"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
