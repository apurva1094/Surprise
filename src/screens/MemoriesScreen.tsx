import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pencil, RotateCcw, X } from 'lucide-react';
import { SCRAPBOOK_DATA, type MemoryCategory, type MemoryPhoto } from '../data/scrapbookData';
import {
  DoodleOliveSprig,
  PaperClip,
  ScrapbookImage,
} from '../components/ScrapbookDecor';

const CATEGORIES: MemoryCategory[] = ['All', 'Together', 'Outings', 'Just Him'];
const STORAGE_KEY = 'tanishq_scrapbook_captions_v2';

export function MemoriesScreen() {
  const [filter, setFilter] = useState<MemoryCategory>('All');
  const [customCaptions, setCustomCaptions] = useState<Record<string, string>>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftCaption, setDraftCaption] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleMemories =
    filter === 'All'
      ? SCRAPBOOK_DATA.memories
      : SCRAPBOOK_DATA.memories.filter((m) => m.category === filter);

  const getCaption = (m: MemoryPhoto) => customCaptions[m.id] ?? m.caption;

  const saveCaption = (id: string) => {
    const trimmed = draftCaption.trim();
    const updated = { ...customCaptions };
    if (trimmed) {
      updated[id] = trimmed;
    } else {
      delete updated[id];
    }
    setCustomCaptions(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    setEditingId(null);
  };

  const resetCaptions = () => {
    setCustomCaptions({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleMemories.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleMemories.length) % visibleMemories.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleMemories.length]);

  const activeLightbox = lightboxIndex !== null ? visibleMemories[lightboxIndex] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24">
      <div className="relative torn-card-soft rounded-sm px-5 py-4 sm:px-7 sm:py-5 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="washi-tape washi-tape-olive -top-2.5 left-8 -rotate-2 hidden sm:block" aria-hidden="true" />
        <div>
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[#3A472A] mb-1">
            Chapter 02 · Polaroid Wall
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#23291A] tracking-tight">
            Our Memories
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <DoodleOliveSprig className="w-20 h-8 opacity-85 hidden sm:block" />
          <p className="font-hand text-3xl text-[#3A472A]">tap any frame to enlarge</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
        <div className="flex items-center gap-1 p-1 bg-[#E5DEC9] border border-[#475336]/20 rounded-sm overflow-x-auto hide-scrollbar">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#475336] text-[#FAF6EC] shadow-sm'
                    : 'text-[#4F5841] hover:text-[#2C3123]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {Object.keys(customCaptions).length > 0 && (
          <button
            type="button"
            onClick={resetCaptions}
            className="inline-flex items-center gap-1.5 text-xs text-[#5C624E] hover:text-[#2C3123] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset captions</span>
          </button>
        )}
      </div>

      {/* Masonry Polaroid Wall (all 20 real photos, NO dates!) */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-8">
        {visibleMemories.map((memory, idx) => {
          const aspectClass =
            memory.aspect === 'portrait'
              ? 'aspect-[3/4]'
              : memory.aspect === 'square'
              ? 'aspect-square'
              : 'aspect-[4/3]';
          const isEditing = editingId === memory.id;
          const tapeClass =
            idx % 3 === 0
              ? 'washi-tape-olive'
              : idx % 3 === 1
              ? 'washi-tape-gingham'
              : '';

          return (
            <article
              key={memory.id}
              className="break-inside-avoid relative pt-3 px-1"
              style={{ transform: `rotate(${memory.rotation}deg)` }}
            >
              {memory.tapeStyle !== 'none' && (
                <div
                  className={`washi-tape ${tapeClass} top-0 left-1/2 -translate-x-1/2 ${
                    idx % 2 === 0 ? 'rotate-2' : '-rotate-2'
                  }`}
                  aria-hidden="true"
                />
              )}
              {idx % 5 === 0 && (
                <PaperClip className="w-5 h-11 absolute -top-2 right-5 z-20 rotate-6" />
              )}

              <div className="polaroid-frame pb-5 transition-transform duration-200 hover:scale-[1.015]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`block w-full overflow-hidden bg-[#DFD7C6] cursor-pointer ${aspectClass}`}
                >
                  <ScrapbookImage
                    src={memory.src}
                    alt={memory.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    filterClass={memory.filterClass}
                    fallbackLabel={memory.title}
                  />
                </button>

                <div className="mt-3.5 px-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C624E] mb-1">
                    <span>
                      {memory.location} · {memory.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(memory.id);
                        setDraftCaption(getCaption(memory));
                      }}
                      aria-label={`Edit caption for ${memory.title}`}
                      className="w-7 h-7 rounded-sm flex items-center justify-center text-[#6B745B] hover:bg-[#E8E2D2] hover:text-[#343E26] transition-colors cursor-pointer shrink-0"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h2 className="font-display text-lg text-[#2C3123] mb-1">{memory.title}</h2>

                  {isEditing ? (
                    <div className="mt-2 space-y-2">
                      <textarea
                        rows={2}
                        value={draftCaption}
                        onChange={(e) => setDraftCaption(e.target.value)}
                        className="w-full text-sm bg-[#FCF9F2] border border-[#475336]/30 rounded-sm px-2.5 py-1.5 text-[#2C3123]"
                        placeholder="Write your own memory note..."
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1 text-xs text-[#5C624E] hover:text-[#2C3123] cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => saveCaption(memory.id)}
                          className="px-3 py-1 text-xs bg-[#475336] text-[#FAF6EC] rounded-sm hover:bg-[#343E26] cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="font-serif-editorial italic text-[1.08rem] text-[#3B4230] leading-snug">
                        {getCaption(memory)}
                      </p>
                      {memory.note && (
                        <p className="font-hand text-2xl text-[#475336] mt-1 leading-tight">
                          {memory.note}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#1F2418]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          data-swipe-ignore="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-[#FAF6EC]/14 hover:bg-[#FAF6EC]/24 text-[#FAF6EC] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setLightboxIndex((lightboxIndex - 1 + visibleMemories.length) % visibleMemories.length)
            }
            aria-label="Previous photograph"
            className="hidden sm:flex w-11 h-11 rounded-full bg-[#FAF6EC]/14 hover:bg-[#FAF6EC]/24 text-[#FAF6EC] items-center justify-center mr-4 cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-3xl w-full bg-[#FAF6EC] rounded-sm p-3 sm:p-5 shadow-2xl border border-[#475336]/25">
            <div className="max-h-[62vh] overflow-hidden bg-[#DFD7C6] flex items-center justify-center">
              <ScrapbookImage
                src={activeLightbox.src}
                alt={activeLightbox.title}
                className="w-full max-h-[62vh] object-contain"
                filterClass={activeLightbox.filterClass}
                fallbackLabel={activeLightbox.title}
              />
            </div>
            <div className="pt-4 pb-1 px-1 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs text-[#5C624E] mb-1">
                  {activeLightbox.location} · {activeLightbox.category}
                </p>
                <h3 className="font-display text-2xl text-[#2C3123]">{activeLightbox.title}</h3>
                <p className="font-serif-editorial italic text-xl text-[#475336] mt-1 leading-snug">
                  {getCaption(activeLightbox)}
                </p>
              </div>
              <div className="flex sm:hidden items-center gap-2 self-end">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleMemories.length) % visibleMemories.length
                    )
                  }
                  className="px-3 py-1.5 rounded-sm bg-[#E8E2D2] text-xs text-[#2C3123] cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleMemories.length)}
                  className="px-3 py-1.5 rounded-sm bg-[#475336] text-xs text-[#FAF6EC] cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleMemories.length)}
            aria-label="Next photograph"
            className="hidden sm:flex w-11 h-11 rounded-full bg-[#FAF6EC]/14 hover:bg-[#FAF6EC]/24 text-[#FAF6EC] items-center justify-center ml-4 cursor-pointer shrink-0"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
