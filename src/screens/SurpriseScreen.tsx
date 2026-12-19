import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../data/scrapbookData';
import {
  DoodleHeart,
  DoodleOliveSprig,
  DoodleSparkle,
  FloatingPetals,
  PaperClip,
  PostageStamp,
  RealRosesAccent,
  RealWaxSeal,
  ScrapbookImage,
} from '../components/ScrapbookDecor';

export function SurpriseScreen() {
  const { surprise, senderName } = SCRAPBOOK_DATA;
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-24 min-h-[calc(100dvh-110px)] flex flex-col items-center justify-center">
      <FloatingPetals count={18} active={opened} />

      <div className="relative z-20 torn-card-soft rounded-sm px-6 py-5 sm:px-8 sm:py-6 text-center max-w-lg mx-auto mb-9">
        <div className="washi-tape washi-tape-gingham -top-2.5 left-1/2 -translate-x-1/2 rotate-2 hidden sm:block" aria-hidden="true" />
        <p className="text-xs tracking-[0.16em] uppercase font-medium text-[#3A472A] mb-2">
          Chapter 06 · {surprise.eyebrow}
        </p>
        <h1 className="font-hand text-5xl sm:text-6xl text-[#23291A] tracking-tight mb-2 leading-none">
          {opened ? surprise.finalHeading : 'A Little Surprise'}
        </h1>
        {!opened && (
          <p className="font-serif-editorial italic text-xl text-[#4E583E]">
            {surprise.closedPrompt}
          </p>
        )}
      </div>

      {!opened ? (
        <button
          type="button"
          onClick={() => setOpened(true)}
          aria-label="Open birthday gift box"
          className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-offset-8 mt-4 mb-10 animate-scrap-in"
        >
          <DoodleSparkle className="w-5 h-5 absolute -top-4 -left-10" />
          <DoodleSparkle className="w-4 h-4 absolute top-14 -right-12" delay="1s" />

          {/* Linen Cream Ribbon Bow */}
          <div className="relative flex items-end justify-center -mb-2 z-20 transition-transform duration-300 group-hover:-translate-y-1.5">
            <span className="block w-14 h-9 rounded-full border-[5px] border-[#475336] -rotate-18 -mr-2 bg-[#475336]/15" />
            <span className="block w-5 h-5 rounded-full bg-[#475336] z-10 shadow-sm" />
            <span className="block w-14 h-9 rounded-full border-[5px] border-[#475336] rotate-18 -ml-2 bg-[#475336]/15" />
          </div>

          <div className="gift-lid relative z-10 w-[236px] sm:w-[270px] h-14 rounded-t-sm bg-[#D8CCB4] border border-[#9DA188] shadow-[0_10px_24px_-12px_rgba(44,49,35,0.34)] flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-1">
            <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-[#475336]" />
          </div>

          <div className="relative w-[218px] sm:w-[250px] h-[168px] sm:h-[188px] rounded-b-sm bg-[#C9BD9F] border border-[#9B9F85] shadow-[0_26px_52px_-20px_rgba(44,49,35,0.38)] overflow-hidden">
            <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-[#475336]" />
            <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 bg-[#6E7F56]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <RealWaxSeal className="w-12 h-12" />
            </div>
            <div className="absolute top-5 right-4 bg-[#FAF6EC] border border-[#9DA188] px-2.5 py-1 rounded-[2px] rotate-[8deg] shadow-sm">
              <span className="font-hand text-xl text-[#343E26] leading-none block">For Tanishq</span>
            </div>
          </div>

          <span className="mt-8 px-6 py-3 rounded-sm bg-[#475336] text-[#FAF6EC] text-sm font-medium shadow-md group-hover:bg-[#343E26] transition-colors">
            Untie Ribbon &amp; Open
          </span>
        </button>
      ) : (
        <div className="relative z-20 w-full max-w-2xl animate-page-fade">
          <div
            className="hidden sm:block absolute -inset-2 grid-note-scrap rotate-[-1deg] rounded-sm opacity-80"
            aria-hidden="true"
          />
          <div className="relative olive-mat-card p-3 sm:p-4 rounded-sm">
            <div className="parchment-sheet torn-edge p-7 sm:p-11 text-center relative overflow-hidden">
              <div className="absolute top-3 left-3 sm:top-5 sm:left-5 animate-stamp-press">
                <RealWaxSeal className="w-14 h-14" />
              </div>
              <RealRosesAccent className="w-32 h-32 absolute -top-6 -right-6 opacity-90" />

              {/* Framed Special Photo #11 */}
              <div className="relative max-w-[290px] sm:max-w-[320px] mx-auto mt-6 mb-8">
                <PaperClip className="w-7 h-14 absolute -top-7 right-6 z-30 rotate-6" />
                <div className="washi-tape washi-tape-gingham -top-3 left-1/2 -translate-x-1/2 -rotate-2" aria-hidden="true" />
                <div className="polaroid-frame rotate-[1.2deg] pb-5">
                  <div className="aspect-[4/5] overflow-hidden bg-[#DFD7C6]">
                    <ScrapbookImage
                      src={surprise.revealedPhoto}
                      alt={surprise.revealedAlt}
                      className="w-full h-full object-cover object-center"
                      filterClass="photo-warm"
                      fallbackLabel="Our Special Photo"
                    />
                  </div>
                  <p className="font-hand text-2xl text-[#3B462B] mt-3.5 px-1 leading-tight">
                    {surprise.polaroidCaption}
                  </p>
                </div>
                <RealRosesAccent className="w-32 h-32 absolute -bottom-8 -left-10 opacity-90" />
              </div>

              <DoodleOliveSprig className="w-24 h-9 mx-auto mb-2 opacity-80" />

              <p className="font-serif-editorial italic text-xl sm:text-[1.45rem] text-[#2C3123] leading-relaxed max-w-xl mx-auto mb-6 relative z-10">
                {surprise.finalMessage}
              </p>

              <div className="flex flex-col items-center gap-3 pt-5 border-t border-[#475336]/20 relative z-10">
                <PostageStamp label="KEEPSAKE" sublabel="No Expiry" />
                <p className="text-sm text-[#5C624E] max-w-md">{surprise.redeemNote}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <p className="font-hand text-4xl text-[#475336] leading-none">{senderName}</p>
                  <DoodleHeart className="w-5 h-5" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpened(false)}
                className="mt-7 inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#E5DEC9] text-[#2C3123] text-xs font-medium hover:bg-[#D8D0B9] transition-colors cursor-pointer relative z-10"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Wrap gift again</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
