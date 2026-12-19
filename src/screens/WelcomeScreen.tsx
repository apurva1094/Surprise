import { ArrowRight, Music2 } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../data/scrapbookData';
import {
  DoodleArrow,
  DoodleFlourish,
  DoodleHeart,
  DoodleOliveSprig,
  DoodleSparkle,
  DoodleUnderline,
  DoodleWildflower,
  FloatingPetals,
  RealRosesAccent,
  RealWaxSeal,
  VintagePostmark,
} from '../components/ScrapbookDecor';
import type { MusicPlayerController } from '../components/MusicPlayer';

export function WelcomeScreen({
  onEnter,
  player,
}: {
  onEnter: () => void;
  player: MusicPlayerController;
}) {
  const { boyfriendName } = SCRAPBOOK_DATA;

  const handleOpenCard = () => {
    if (!player.isPlaying) {
      player.startPlayback();
    }
    onEnter();
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 py-14 overflow-hidden">
      <FloatingPetals count={14} active />

      {/* Full-bleed edge-to-edge botanical florals melted organically into the corners (NO book/card border, NO photo!) */}
      <RealRosesAccent className="w-52 h-52 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] absolute -top-10 -left-10 sm:-top-14 sm:-left-14 opacity-90 rotate-12" />
      <RealRosesAccent className="w-56 h-56 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] absolute -bottom-12 -right-10 sm:-bottom-16 sm:-right-14 opacity-90 -rotate-12" />
      <RealRosesAccent className="hidden md:block w-52 h-52 lg:w-64 lg:h-64 absolute -top-8 -right-8 opacity-65 -scale-x-100 rotate-6" />
      <RealRosesAccent className="hidden md:block w-48 h-48 lg:w-60 lg:h-60 absolute -bottom-10 -left-8 opacity-65 rotate-45" />

      {/* Delicate animated fine-line ink botanical doodles scattered gracefully across the open canvas */}
      <div className="pointer-events-none select-none absolute top-16 left-[12%] sm:left-[18%] opacity-75 animate-botanical-sway">
        <DoodleWildflower className="w-12 h-16 sm:w-16 sm:h-24 -rotate-12" />
      </div>
      <div className="pointer-events-none select-none absolute bottom-16 right-[10%] sm:right-[18%] opacity-70 animate-botanical-sway">
        <DoodleWildflower className="w-12 h-16 sm:w-16 sm:h-24 rotate-12 -scale-x-100" />
      </div>
      <div className="pointer-events-none select-none absolute top-[22%] right-[12%] sm:right-[20%] opacity-65">
        <DoodleOliveSprig className="w-24 sm:w-36 h-12 rotate-12" />
      </div>
      <div className="pointer-events-none select-none absolute bottom-[22%] left-[10%] sm:left-[18%] opacity-65">
        <DoodleOliveSprig className="w-24 sm:w-36 h-12 -rotate-12" flip />
      </div>

      {/* Airy, Open, Full-Bleed Happy Birthday Centerpiece (NO rectangular frame, NO book cover!) */}
      <div className="relative z-20 max-w-2xl w-full mx-auto flex flex-col items-center text-center animate-scrap-in">
        <DoodleSparkle className="w-5 h-5 sm:w-6 sm:h-6 absolute -top-4 left-[14%] sm:left-[20%]" />
        <DoodleSparkle
          className="w-4 h-4 sm:w-5 sm:h-5 absolute top-8 right-[12%] sm:right-[18%]"
          delay="1.1s"
        />
        <DoodleHeart className="w-6 h-6 sm:w-7 sm:h-7 absolute bottom-16 right-[10%] sm:right-[14%] opacity-80" />

        {/* Subtle olive botanical wax seal floating beside the vintage postmark */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 sm:w-16 h-px bg-[#475336]/35" aria-hidden="true" />
          <RealWaxSeal className="w-11 h-11 sm:w-12 sm:h-12 animate-stamp-press" />
          <div className="w-12 sm:w-16 h-px bg-[#475336]/35" aria-hidden="true" />
        </div>

        {/* Arched ink olive branch above title */}
        <DoodleOliveSprig className="w-32 sm:w-40 h-11 sm:h-12 mb-1 animate-botanical-sway" />

        <p className="text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#4F5D3B] mb-2">
          A Keepsake Made With Love
        </p>

        {/* Main Cursive Hero Title */}
        <h1
          className="font-hand leading-[0.88] text-[#2F3923] tracking-normal mb-1"
          style={{ fontSize: 'clamp(4rem, 11vw, 6.75rem)' }}
        >
          Happy Birthday
        </h1>

        <DoodleUnderline className="w-44 sm:w-64 h-3.5 mt-1 mb-2" />

        <p
          className="font-display italic text-[#52603E] leading-tight mb-3"
          style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}
        >
          {boyfriendName}
        </p>

        <DoodleFlourish className="w-40 sm:w-52 h-5 mb-4 opacity-80" />

        <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#3F4832] max-w-md leading-relaxed mb-8">
          Pressed memories, handwritten notes, our favourite ride, and a song waiting inside for you.
        </p>

        {/* Single primary CTA with delicate looping doodle arrow */}
        <div className="flex flex-col items-center gap-3.5">
          <div className="relative inline-flex items-center">
            <DoodleArrow className="hidden sm:block w-12 h-8 absolute -left-14 top-1/2 -translate-y-1/2 opacity-75" />
            <button
              type="button"
              onClick={handleOpenCard}
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-sm bg-[#445034] text-[#FAF6EC] hover:bg-[#333D26] font-medium text-sm shadow-[0_14px_28px_-12px_rgba(44,49,35,0.46)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>Open</span>
              <ArrowRight className="w-4 h-4 text-[#DFE4D2]" />
            </button>
          </div>

          <button
            type="button"
            onClick={player.togglePlay}
            className="inline-flex items-center gap-1.5 text-xs text-[#4F5D3B] hover:text-[#2F3923] transition-colors cursor-pointer"
          >
            <Music2 className="w-3.5 h-3.5" />
            <span>
              {player.isPlaying
                ? 'Pause soundtrack'
                : 'Play Tu Bole Main Boloon'}
            </span>
          </button>
        </div>

        {/* Quiet vintage postmark anchored gently below on desktop */}
        <div className="hidden sm:block absolute -bottom-14 -left-10 opacity-50 scale-[0.82]">
          <VintagePostmark topText="BIRTHDAY EDITION" centerText="With Love" />
        </div>
      </div>
    </section>
  );
}
