import React, { useEffect, useState } from 'react';
import {
  Expand,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Plus,
  Upload,
  Download,
  Image as ImageIcon,
  Video as VideoIcon,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { GALLERY_ITEMS, type GalleryMediaItem } from '../data/galleryMedia';
import { BrandImage } from './BrandImage';
import { MotionReveal } from './MotionReveal';

const LOCAL_GALLERY_KEY = 'autolab_gallery_items_v1';

interface GalleryGridProps {
  limit?: number;
  showFilter?: boolean;
  manageable?: boolean;
}

export function GalleryGrid({
  limit,
  showFilter = false,
  manageable = false,
}: GalleryGridProps) {
  const [items, setItems] = useState<GalleryMediaItem[]>(GALLERY_ITEMS);
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const [manageOpen, setManageOpen] = useState(false);
  const [newType, setNewType] = useState<'image' | 'video'>('image');
  const [newSrc, setNewSrc] = useState('');
  const [newAlt, setNewAlt] = useState('');
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    let active = true;

    async function loadGallery() {
      // 1. Try Node/SQLite /api/gallery first
      try {
        const res = await fetch('/api/gallery', { cache: 'no-store' });
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const json = await res.json();
          if (active && Array.isArray(json.items)) {
            setItems(json.items);
            return;
          }
        }
      } catch {
        // Static hosting fallback below
      }

      // 2. Check local browser edits (saved on Hostinger / static browser)
      try {
        const stored = localStorage.getItem(LOCAL_GALLERY_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (active && Array.isArray(parsed)) {
            setItems(parsed);
            return;
          }
        }
      } catch {
        // ignore storage errors
      }

      // 3. Check /gallery/media.json manifest on Hostinger
      try {
        const res = await fetch('/gallery/media.json', { cache: 'no-store' });
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const json = await res.json();
          if (active && Array.isArray(json)) {
            const valid = json.filter(
              (item): item is GalleryMediaItem =>
                Boolean(item && typeof item.src === 'string' && (item.type === 'image' || item.type === 'video'))
            );
            setItems(valid);
            return;
          }
        }
      } catch {
        // Fallback smoothly to bundled GALLERY_ITEMS
      }
    }

    loadGallery();
    return () => {
      active = false;
    };
  }, []);

  function saveLocal(nextItems: GalleryMediaItem[]) {
    try {
      localStorage.setItem(LOCAL_GALLERY_KEY, JSON.stringify(nextItems));
    } catch {
      // storage quota exceeded if large video data URL
    }
  }

  function handleFilePick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatusMsg(null);
    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    if (!isVideo && !isImage) {
      setStatusMsg({ kind: 'err', text: 'Please select a photo or short MP4/MOV video file.' });
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setStatusMsg({ kind: 'err', text: 'Please select a file under 15 MB, or paste a hosted URL.' });
      return;
    }
    setNewType(isVideo ? 'video' : 'image');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewSrc(reader.result);
        if (!newAlt) setNewAlt(file.name.replace(/\.[^.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleAddMedia(e: React.FormEvent) {
    e.preventDefault();
    if (!newSrc.trim()) {
      setStatusMsg({ kind: 'err', text: 'Enter an image/video URL or upload a file.' });
      return;
    }
    setSaving(true);
    setStatusMsg(null);

    const payload = {
      type: newType,
      src: newSrc.trim(),
      poster: '',
      alt: newAlt.trim() || 'The Auto Lab Workshop Gallery',
    };

    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const json = await res.json();
        if (json.item) {
          const updated = [...items, json.item];
          setItems(updated);
          saveLocal(updated);
          setNewSrc('');
          setNewAlt('');
          setStatusMsg({ kind: 'ok', text: 'Added to workshop gallery.' });
          setSaving(false);
          return;
        }
      }
    } catch {
      // Static Hostinger fallback
    }

    const localItem: GalleryMediaItem = {
      id: `gal-${Date.now()}`,
      ...payload,
    };
    const updated = [...items, localItem];
    setItems(updated);
    saveLocal(updated);
    setNewSrc('');
    setNewAlt('');
    setStatusMsg({
      kind: 'ok',
      text: 'Added! On Hostinger static hosting, use "Download media.json" to save globally.',
    });
    setSaving(false);
  }

  async function handleDelete(id: string) {
    setStatusMsg(null);
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    saveLocal(updated);
    if (activeIndex !== null) setActiveIndex(null);

    try {
      await fetch(`/api/gallery/${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {
      // static hosting already updated state & localStorage
    }
    setStatusMsg({ kind: 'ok', text: 'Removed item from gallery.' });
  }

  function handleExportJson() {
    const cleanItems = items.filter((i) => !i.src.startsWith('data:'));
    const blob = new Blob([JSON.stringify(cleanItems, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'media.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  const filtered =
    filter === 'all' ? items : items.filter((item) => item.type === filter);
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  const hasVideos = items.some((i) => i.type === 'video');

  function openLightbox(idx: number) {
    if (manageOpen) return;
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
      {(showFilter || manageable) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {showFilter && hasVideos ? (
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
          ) : (
            <div />
          )}

          {manageable && (
            <button
              type="button"
              onClick={() => {
                setManageOpen((prev) => !prev);
                setStatusMsg(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                manageOpen
                  ? 'bg-[#e3262e] border-[#e3262e] text-white'
                  : 'bg-[#141414] border-white/15 hover:border-[#e3262e] text-white'
              }`}
            >
              <Plus className="w-4 h-4" />
              <span>{manageOpen ? 'Done Managing' : 'Add / Delete Media'}</span>
            </button>
          )}
        </div>
      )}

      {/* Owner Gallery Management Panel (Add Photos / Short Videos + Delete + Export JSON) */}
      {manageable && manageOpen && (
        <div className="bg-[#121212] border border-[#e3262e]/40 rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                Manage Workshop Gallery
              </h2>
              <p className="text-xs text-neutral-400">
                Add new photos or short videos below, or click the trash button on any item to delete it.
              </p>
            </div>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a1a1a] border border-white/15 hover:border-white/40 text-xs font-medium text-neutral-200 transition-colors cursor-pointer self-start"
            >
              <Download className="w-3.5 h-3.5 text-[#ff4148]" />
              <span>Download media.json</span>
            </button>
          </div>

          {statusMsg && (
            <div
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-md text-xs border ${
                statusMsg.kind === 'ok'
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                  : 'bg-[#e3262e]/15 border-[#e3262e]/40 text-red-200'
              }`}
            >
              {statusMsg.kind === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          <form onSubmit={handleAddMedia} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Type
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setNewType('image')}
                  className={`py-2 rounded-md text-xs font-medium border flex items-center justify-center gap-1 cursor-pointer ${
                    newType === 'image'
                      ? 'bg-[#e3262e] border-[#e3262e] text-white'
                      : 'bg-[#090909] border-white/15 text-neutral-300'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => setNewType('video')}
                  className={`py-2 rounded-md text-xs font-medium border flex items-center justify-center gap-1 cursor-pointer ${
                    newType === 'video'
                      ? 'bg-[#e3262e] border-[#e3262e] text-white'
                      : 'bg-[#090909] border-white/15 text-neutral-300'
                  }`}
                >
                  <VideoIcon className="w-3.5 h-3.5" />
                  <span>Video</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-5">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Photo / MP4 Video URL (or upload file)
              </label>
              <input
                type="text"
                value={newSrc}
                onChange={(e) => setNewSrc(e.target.value)}
                placeholder="https://... or /gallery/clip.mp4"
                className="w-full bg-[#090909] border border-white/15 rounded-md px-3 py-2 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#e3262e]"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
                Upload File (Optional)
              </label>
              <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-dashed border-white/25 hover:border-[#e3262e] bg-[#090909] text-xs text-neutral-300 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#ff4148]" />
                <span>Choose Photo / Video</span>
                <input
                  type="file"
                  accept="image/*,video/mp4,video/quicktime,video/webm"
                  onChange={handleFilePick}
                  className="hidden"
                />
              </label>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="w-full py-2.5 px-4 rounded-md bg-[#e3262e] hover:bg-[#c81e25] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
              >
                {saving ? 'Adding...' : 'Add Item'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Clean Captionless Media Grid — 2 cols on mobile, 4 on desktop (or 3 on full Gallery page) */}
      {displayed.length === 0 ? (
        <div className="bg-[#121212] border border-white/10 rounded-lg p-10 text-center text-sm text-neutral-400">
          No gallery items yet. Click &ldquo;Add / Delete Media&rdquo; to upload workshop photos or short videos.
        </div>
      ) : (
        <div
          className={`grid grid-cols-2 ${
            limit ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-3.5 sm:gap-5`}
        >
          {displayed.map((item, idx) => (
            <MotionReveal key={item.id || idx} delay={idx * 0.04}>
              <div className="relative group aspect-[4/3] bg-[#121212] border border-white/10 hover:border-[#e3262e]/80 rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-10px_rgba(227,38,46,0.28)]">
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={item.alt || `Open gallery item ${idx + 1}`}
                  className="block w-full h-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#e3262e]"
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
                      {!manageOpen && (
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                          <span className="w-10 h-10 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center">
                            <Expand className="w-4 h-4" />
                          </span>
                        </div>
                      )}
                    </>
                  )}
                </button>

                {manageable && manageOpen && (
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Delete gallery item"
                    className="absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-md bg-[#e3262e] hover:bg-[#c81e25] text-white flex items-center justify-center shadow-lg cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </MotionReveal>
          ))}
        </div>
      )}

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
