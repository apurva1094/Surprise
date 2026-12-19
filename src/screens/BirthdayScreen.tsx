import { useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../data/scrapbookData';
import { InlineMusicCard, type MusicPlayerController } from '../components/MusicPlayer';
import {
  ConfettiBurst,
  DoodleFlourish,
  DoodleOliveSprig,
  DoodleSparkle,
  DoodleUnderline,
  RealRosesAccent,
  RealWaxSeal,
} from '../components/ScrapbookDecor';

export function BirthdayScreen({ player }: { player: MusicPlayerController }) {
  const { birthday } = SCRAPBOOK_DATA;
  const totalCandles = birthday.candleCount;
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: totalCandles }, () => true)
  );
  const [justBlown, setJustBlown] = useState<number | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  const remaining = litCandles.filter(Boolean).length;
  const allBlownOut = remaining === 0;

  const extinguishCandle = (index: number) => {
    if (!litCandles[index]) return;
    setJustBlown(index);
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((c) => !c)) {
        setCelebrating(true);
      }
      return next;
    });
    window.setTimeout(() => setJustBlown((curr) => (curr === index ? null : curr)), 1200);
  };

  const blowOutAll = () => {
    setLitCandles(Array.from({ length: totalCandles }, () => false));
    setCelebrating(true);
  };

  const relight = () => {
    setCelebrating(false);
    setLitCandles(Array.from({ length: totalCandles }, () => true));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-24">
      <ConfettiBurst active={celebrating} />

      <div className="relative torn-card-soft rounded-sm px-6 py-5 sm:px-8 sm:py-6 text-center max-w-xl mx-auto mb-9">
        <div className="washi-tape washi-tape-olive -top-2.5 left-1/2 -translate-x-1/2 -rotate-2 hidden sm:block" aria-hidden="true" />
        <p className="text-xs tracking-[0.16em] uppercase font-medium text-[#3A472A] mb-2">
          Chapter 05 · Celebration
        </p>
        <h1 className="font-display text-3xl sm:text-5xl text-[#23291A] tracking-tight mb-1">
          {birthday.heading}
        </h1>
        <DoodleUnderline className="w-36 h-3 mx-auto mb-2" />
        <p className="font-hand text-3xl text-[#3A472A]">
          {allBlownOut ? 'your wish is floating into the air' : birthday.instruction}
        </p>
      </div>

      {/* Vintage Beige & Olive Cake Stage */}
      <div className="relative mb-8 animate-scrap-in">
        <div
          className="hidden sm:block absolute -inset-2 grid-note-scrap rotate-[0.7deg] rounded-sm opacity-75"
          aria-hidden="true"
        />
        <div className="washi-tape washi-tape-olive -top-2.5 left-12 -rotate-2 hidden sm:block" aria-hidden="true" />
        <div className="washi-tape washi-tape-gingham -top-2.5 right-12 rotate-2 hidden sm:block" aria-hidden="true" />

        <div className="relative olive-mat-card p-3 sm:p-4 rounded-sm">
          <div className="parchment-sheet relative px-6 pt-16 pb-10 overflow-hidden">
            <div
              className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[360px] h-[220px] rounded-full transition-opacity duration-700 ${
                remaining > 0 ? 'opacity-65' : 'opacity-0'
              }`}
              style={{
                background:
                  'radial-gradient(circle, rgba(244,210,136,0.45) 0%, rgba(168,176,142,0.18) 48%, transparent 72%)',
              }}
              aria-hidden="true"
            />

            <RealRosesAccent className="hidden sm:block absolute -top-6 -left-6 w-36 h-36 opacity-85" />
            <RealRosesAccent className="hidden sm:block absolute -bottom-8 -right-6 w-40 h-40 opacity-90 rotate-180" />
            <DoodleSparkle className="w-5 h-5 absolute top-8 right-10" />
            <DoodleOliveSprig className="hidden sm:block w-24 h-9 absolute bottom-6 left-8 opacity-65" />

            {/* Cake Assembly (Cream, Olive & Antique Brass Vintage Tiered Cake) */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="flex items-end justify-center gap-5 sm:gap-7 mb-0 h-24">
                {litCandles.map((isLit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => extinguishCandle(idx)}
                    aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} extinguished`}
                    className="relative flex flex-col items-center justify-end cursor-pointer group focus-visible:outline-offset-4 px-1"
                  >
                    {justBlown === idx && (
                      <span
                        className="candle-smoke absolute -top-6 left-1/2 w-3.5 h-3.5 rounded-full bg-[#7A816B]/65 blur-[2px] pointer-events-none"
                        aria-hidden="true"
                      />
                    )}

                    {isLit ? (
                      <span
                        className="candle-flame absolute -top-7 left-1/2 w-4 h-7 pointer-events-none"
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 20 32"
                          className="w-full h-full drop-shadow-[0_0_8px_rgba(240,180,72,0.85)]"
                        >
                          <path
                            d="M10 1 C15 9, 19 16, 17 24 C15 29, 12 31, 10 31 C8 31, 5 29, 3 24 C1 16, 5 9, 10 1 Z"
                            fill="#E6A13C"
                          />
                          <path
                            d="M10 10 C13 15, 14 19, 13 24 C12 27, 11 28, 10 28 C9 28, 8 27, 7 24 C6 19, 7 15, 10 10 Z"
                            fill="#FFF3C8"
                          />
                        </svg>
                      </span>
                    ) : (
                      <span className="h-0" aria-hidden="true" />
                    )}

                    <span className="w-0.5 h-2.5 bg-[#3A3528] block" aria-hidden="true" />

                    <span
                      className="w-3.5 h-14 sm:h-16 rounded-t-sm block shadow-inner transition-transform group-hover:scale-105"
                      style={{
                        background:
                          idx % 2 === 0
                            ? 'repeating-linear-gradient(135deg, #F8F4EA 0px, #F8F4EA 6px, #687551 6px, #687551 10px)'
                            : 'repeating-linear-gradient(135deg, #F8F4EA 0px, #F8F4EA 6px, #B49B6B 6px, #B49B6B 10px)',
                      }}
                    />
                  </button>
                ))}
              </div>

              <div className="relative w-[196px] sm:w-[230px] h-[54px] rounded-t-2xl bg-[#F8F4EA] border border-[#C9C2AC] shadow-sm overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-5 bg-[#FFFDF8] rounded-b-xl border-b border-[#DDD5C1]" />
                <div className="flex justify-around items-center absolute inset-x-3 top-1.5" aria-hidden="true">
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className="w-2.5 h-2.5 rounded-full bg-[#4F5D3B]" />
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-2.5 border-t border-b border-dotted border-[#9C8354]/90 h-2" />
              </div>

              <div className="relative w-[264px] sm:w-[320px] h-[74px] rounded-t-xl bg-[#DCE0CE] border border-[#B2B9A0] shadow-md overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-6 bg-[#FFFDF8] border-b border-[#D2CEBE] flex justify-around items-end pb-0.5">
                  {Array.from({ length: 9 }, (_, i) => (
                    <span key={i} className="w-3 h-3 rounded-full bg-[#6B7855]/45" />
                  ))}
                </div>
                <div className="h-full flex items-center justify-center pt-5">
                  <span className="font-hand text-3xl text-[#343E26] select-none">
                    Happy Birthday
                  </span>
                </div>
              </div>

              <div className="w-[300px] sm:w-[368px] h-3.5 rounded-full bg-[#CFC6B0] border border-[#A59C84] shadow-sm" />
              <div className="w-24 h-6 bg-gradient-to-b from-[#BDB39A] to-[#D9D0BA] rounded-b-lg" />
              <div className="w-40 h-2.5 rounded-full bg-[#BDB39A]" />
            </div>

            <div className="mt-8 flex items-center justify-center gap-3 flex-wrap relative z-10">
              {remaining > 0 ? (
                <>
                  <span className="text-xs text-[#5C624E] tabular-nums">
                    {remaining} {remaining === 1 ? 'candle' : 'candles'} still lit
                  </span>
                  <span aria-hidden="true" className="text-[#8E957D]">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={blowOutAll}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#475336] text-[#FAF6EC] text-xs font-medium hover:bg-[#343E26] transition-colors cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Blow out all</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={relight}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#E5DEC9] text-[#2C3123] text-xs font-medium hover:bg-[#D8D0B9] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Relight candles</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Wish Reveal Card */}
      {allBlownOut && (
        <div className="parchment-sheet torn-edge p-8 sm:p-11 text-center mb-8 animate-page-fade flex flex-col items-center">
          <RealWaxSeal className="w-14 h-14 mb-3 animate-stamp-press" />
          <p className="text-xs tracking-[0.14em] uppercase text-[#5C624E] mb-2">
            Your Wish Is Sealed
          </p>
          <h2 className="font-hand text-4xl sm:text-5xl text-[#3B462B] mb-2 leading-tight">
            {birthday.wishHeadline}
          </h2>
          <DoodleFlourish className="w-36 h-4 mb-4 opacity-75" />
          <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#2C3123] leading-relaxed max-w-xl mx-auto mb-4">
            {birthday.wishMessage}
          </p>
          <p className="font-hand text-2xl text-[#5C624E]">{birthday.wishFootnote}</p>
        </div>
      )}

      <InlineMusicCard player={player} />
    </div>
  );
}
