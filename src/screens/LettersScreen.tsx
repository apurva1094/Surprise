import { useState } from 'react';
import { X } from 'lucide-react';
import { SCRAPBOOK_DATA, type LoveLetter } from '../data/scrapbookData';
import {
  DoodleFlourish,
  DoodleOliveSprig,
  DoodleSparkle,
  PostageStamp,
  RealRosesAccent,
  RealWaxSeal,
} from '../components/ScrapbookDecor';

export function LettersScreen() {
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [activeLetter, setActiveLetter] = useState<LoveLetter | null>(null);

  const handleOpenEnvelope = (letter: LoveLetter) => {
    setOpeningId(letter.id);
    window.setTimeout(() => {
      setActiveLetter(letter);
    }, 460);
  };

  const handleCloseLetter = () => {
    setActiveLetter(null);
    window.setTimeout(() => setOpeningId(null), 180);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-24">
      <div className="relative torn-card-soft rounded-sm px-5 py-4 sm:px-7 sm:py-5 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="washi-tape washi-tape-gingham -top-2.5 left-8 -rotate-2 hidden sm:block" aria-hidden="true" />
        <div>
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[#3A472A] mb-1">
            Chapter 04 · Sealed Correspondence
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#23291A] tracking-tight">
            Letters For You
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <DoodleOliveSprig className="w-20 h-8 opacity-85 hidden sm:block" />
          <p className="font-hand text-3xl text-[#3A472A]">break the wax seal to read</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {SCRAPBOOK_DATA.letters.map((letter, idx) => {
          const isOpen = openingId === letter.id;
          const tilt = idx % 2 === 0 ? '-rotate-[1deg]' : 'rotate-[1deg]';

          return (
            <button
              key={letter.id}
              type="button"
              onClick={() => handleOpenEnvelope(letter)}
              style={{ animationDelay: `${idx * 80}ms` }}
              className={`group envelope-scene relative text-left w-full ${tilt} hover:rotate-0 transition-transform duration-300 cursor-pointer animate-scrap-in`}
            >
              {/* Layered grid paper peeking behind envelope */}
              <div
                className={`absolute inset-0 grid-note-scrap rounded-sm opacity-75 ${
                  idx % 2 === 0
                    ? 'rotate-[2.4deg] translate-x-1.5 translate-y-1.5'
                    : '-rotate-[2.4deg] -translate-x-1.5 translate-y-1.5'
                }`}
                aria-hidden="true"
              />

              <div className="relative h-[245px] sm:h-[268px] rounded-sm bg-[#E5DEC9] border border-[#9DA188] shadow-[0_20px_40px_-20px_rgba(44,49,35,0.34)] overflow-hidden">
                <div
                  className="absolute inset-x-0 top-0 h-32 bg-[#D7CFC0]"
                  style={{ clipPath: 'polygon(0 0, 100% 0, 50% 92%)' }}
                  aria-hidden="true"
                />

                <div className="absolute top-3.5 right-3.5 z-10 opacity-90">
                  <PostageStamp label={letter.stampLabel} />
                </div>

                <div
                  className={`envelope-flap absolute inset-x-0 top-0 h-[132px] z-20 ${
                    isOpen ? 'open' : ''
                  }`}
                >
                  <div
                    className="w-full h-full bg-[#EFE9D8] border-b border-[#B7B29A] shadow-[0_6px_14px_-8px_rgba(44,49,35,0.22)]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
                  />
                </div>

                <div
                  className={`absolute inset-x-6 top-6 bottom-6 bg-[#FCF9F2] border border-[#D4CCB8] rounded-[2px] transition-transform duration-500 ${
                    isOpen ? '-translate-y-8' : 'group-hover:-translate-y-1.5'
                  }`}
                  aria-hidden="true"
                />

                <div
                  className="absolute inset-0 bg-[#F2ECDD] z-10 pointer-events-none"
                  style={{ clipPath: 'polygon(0 100%, 0 38%, 50% 72%, 100% 38%, 100% 100%)' }}
                  aria-hidden="true"
                />

                {/* REAL Photorealistic Olive Green Wax Seal */}
                <div
                  className={`absolute left-1/2 top-[112px] -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-300 ${
                    isOpen ? 'scale-75 opacity-0' : 'group-hover:scale-105'
                  }`}
                  aria-hidden="true"
                >
                  <RealWaxSeal className="w-14 h-14 text-[20px]" initial={letter.waxInitial} />
                </div>

                <div className="absolute inset-x-5 bottom-5 z-20 text-center">
                  <h2 className="font-hand text-[2.1rem] sm:text-[2.35rem] leading-none text-[#2C3123] group-hover:text-[#475336] transition-colors">
                    {letter.envelopeTitle}
                  </h2>
                  <p className="font-serif-editorial italic text-base text-[#5C624E] mt-1">
                    {letter.envelopeSubtitle}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Opened Letter Modal */}
      {activeLetter && (
        <div
          className="fixed inset-0 z-50 bg-[#1F2418]/74 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={activeLetter.envelopeTitle}
          data-swipe-ignore="true"
          onClick={handleCloseLetter}
        >
          <div
            className="olive-mat-card p-3 sm:p-4 rounded-sm max-w-2xl w-full my-8 animate-page-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="letter-paper relative rounded-[2px] p-7 sm:p-11 overflow-hidden">
              <button
                type="button"
                onClick={handleCloseLetter}
                aria-label="Fold letter away"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-sm flex items-center justify-center text-[#5C624E] hover:bg-[#E8E2D2] hover:text-[#2C3123] transition-colors cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-between gap-4 mb-4">
                <RealWaxSeal className="w-12 h-12" />
                <DoodleSparkle className="w-4 h-4 mr-8 opacity-75" />
              </div>

              <h3 className="font-hand text-4xl sm:text-5xl text-[#3B462B] mb-2 leading-tight">
                {activeLetter.envelopeTitle}
              </h3>
              <DoodleFlourish className="w-36 h-4 mb-4 opacity-70" />

              <p className="font-hand text-3xl text-[#2C3123] mb-4">{activeLetter.greeting}</p>

              <div className="space-y-4 font-serif-editorial text-xl sm:text-[1.28rem] text-[#2C3123] leading-[1.72] relative z-10">
                {activeLetter.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-7 flex items-end justify-between gap-4 relative z-10">
                <div>
                  <p className="font-serif-editorial italic text-lg text-[#5C624E]">
                    {activeLetter.closing}
                  </p>
                  <p className="font-hand text-4xl text-[#475336] mt-0.5 leading-none">
                    {activeLetter.signature}
                  </p>
                </div>
                <RealRosesAccent className="w-32 h-32 -mb-5 hidden sm:block" />
              </div>

              <p className="mt-6 pt-4 border-t border-[#475336]/20 font-serif-editorial italic text-base text-[#5C624E] relative z-10">
                {activeLetter.postscript}
              </p>

              <div className="mt-6 flex justify-end relative z-10">
                <button
                  type="button"
                  onClick={handleCloseLetter}
                  className="px-5 py-2 rounded-sm bg-[#475336] text-[#FAF6EC] text-xs font-medium hover:bg-[#343E26] transition-colors cursor-pointer"
                >
                  Tuck Back Into Envelope
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
