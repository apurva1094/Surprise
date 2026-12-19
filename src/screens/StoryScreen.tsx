import { SCRAPBOOK_DATA } from '../data/scrapbookData';
import {
  DoodleHeart,
  DoodleOliveSprig,
  DoodleSparkle,
  DoodleWildflower,
  PaperClip,
  PostageStamp,
  RealRosesAccent,
  RealWaxSeal,
  ScrapbookImage,
} from '../components/ScrapbookDecor';

export function StoryScreen() {
  const milestones = SCRAPBOOK_DATA.storyMilestones;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-24">
      <div className="relative torn-card-soft rounded-sm px-5 py-4 sm:px-7 sm:py-5 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="washi-tape washi-tape-olive -top-2.5 left-8 -rotate-2 hidden sm:block" aria-hidden="true" />
        <div>
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[#3A472A] mb-1">
            Chapter 03 · Keepsake Pages
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#23291A] tracking-tight">
            Our Story
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <DoodleOliveSprig className="w-20 h-8 opacity-85 hidden sm:block" />
          <p className="font-hand text-3xl text-[#3A472A]">every chapter worth keeping</p>
        </div>
      </div>

      {/* Alternating Olive & Beige Scrapbook Timeline (NO dates!) */}
      <div className="relative">
        <div
          className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-px w-px border-l border-dashed border-[#475336]/40"
          aria-hidden="true"
        />

        <div className="space-y-16 sm:space-y-20">
          {milestones.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const photoTilt = isEven ? '-rotate-[1.6deg]' : 'rotate-[1.6deg]';

            return (
              <article
                key={item.id}
                style={{ animationDelay: `${idx * 80}ms` }}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center pl-11 md:pl-0 animate-scrap-in"
              >
                <span
                  className="absolute left-4 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#475336] ring-4 ring-[#EDE6D6]"
                  aria-hidden="true"
                />

                {/* Photo column */}
                <div className={isEven ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'}>
                  <div
                    className={`relative max-w-[360px] mx-auto ${photoTilt} hover:rotate-0 transition-transform duration-300`}
                  >
                    {/* Grid-paper scrap layered behind polaroid */}
                    <div
                      className={`absolute inset-0 grid-note-scrap rounded-[2px] ${
                        isEven
                          ? 'rotate-[2.8deg] translate-x-2 translate-y-2'
                          : '-rotate-[2.8deg] -translate-x-2 translate-y-2'
                      }`}
                      aria-hidden="true"
                    />
                    <div
                      className={`washi-tape -top-2.5 ${
                        isEven
                          ? 'washi-tape-olive left-8 -rotate-3'
                          : 'washi-tape-gingham right-8 rotate-3'
                      }`}
                      aria-hidden="true"
                    />
                    {idx % 2 === 0 && (
                      <PaperClip className="w-6 h-12 absolute -top-6 right-8 z-20 rotate-6" />
                    )}

                    <div className="relative polaroid-frame pb-4">
                      <div className="overflow-hidden bg-[#F2EDE1] flex items-center justify-center">
                        <ScrapbookImage
                          src={item.photoSrc}
                          alt={item.title}
                          className="w-full h-auto max-h-[480px] object-contain block"
                          filterClass={item.filterClass}
                          fallbackLabel={item.title}
                        />
                      </div>
                      <p className="font-hand text-2xl text-[#3B462B] text-center mt-3 leading-tight">
                        {item.handwrittenNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Copy parchment card */}
                <div className={isEven ? 'md:order-2 md:pl-8' : 'md:order-1 md:pr-8'}>
                  <div className="torn-card-soft rounded-sm p-6 sm:p-7 relative overflow-hidden">
                    <DoodleSparkle className="w-4 h-4 absolute bottom-4 right-4 opacity-70" />
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <PostageStamp label={item.stampLabel} />
                      <span className="text-[11px] tracking-[0.14em] uppercase text-[#5C624E]">
                        {item.chapter}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl text-[#2C3123] mb-1">
                      {item.title}
                    </h2>
                    <p className="font-serif-editorial italic text-lg text-[#475336] mb-3">
                      {item.location}
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#4E5343] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Quiet heirloom sign-off */}
      <div className="mt-20 flex flex-col items-center text-center">
        <div className="relative mb-3 flex items-center justify-center">
          <DoodleWildflower className="w-10 h-14 -mr-2 opacity-65 animate-botanical-sway" />
          <div className="relative">
            <RealRosesAccent className="w-32 h-32 opacity-90" />
            <div className="absolute inset-0 flex items-center justify-center">
              <RealWaxSeal className="w-12 h-12" />
            </div>
          </div>
          <DoodleWildflower className="w-10 h-14 -ml-2 opacity-65 -scale-x-100 animate-botanical-sway" />
        </div>
        <div className="flex items-center gap-2 mb-1">
          <p className="font-hand text-4xl text-[#343E26]">To be continued…</p>
          <DoodleHeart className="w-5 h-5" />
        </div>
        <p className="font-serif-editorial italic text-xl text-[#5C624E] max-w-md">
          for as long as you keep holding my hand.
        </p>
      </div>
    </div>
  );
}
