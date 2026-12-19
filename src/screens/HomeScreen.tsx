import { ArrowUpRight, Cake, Film, Gift, Heart, Image, Mail } from 'lucide-react';
import { SCRAPBOOK_DATA, type ScreenId } from '../data/scrapbookData';
import { InlineMusicCard, type MusicPlayerController } from '../components/MusicPlayer';
import {
  DoodleFlourish,
  DoodleHeart,
  DoodleOliveSprig,
  DoodleSparkle,
  DoodleUnderline,
  DoodleWildflower,
  PaperClip,
  PostageStamp,
  RealRosesAccent,
  RealWaxSeal,
  ScrapbookImage,
  VINTAGE_ASSETS,
  VintagePostmark,
} from '../components/ScrapbookDecor';

const CHAPTER_CARDS: {
  id: ScreenId;
  chapter: string;
  title: string;
  subtitle: string;
  note: string;
  tapeClass: string;
  icon: typeof Film;
}[] = [
  {
    id: 'movie',
    chapter: 'Reel 01',
    title: 'Our Movie',
    subtitle: 'Watch our car ride clip in the vintage screening room.',
    note: 'press play & smile',
    tapeClass: 'washi-tape-olive',
    icon: Film,
  },
  {
    id: 'memories',
    chapter: 'Gallery 02',
    title: 'Our Memories',
    subtitle: 'Every polaroid pinned together on one keepsake wall.',
    note: 'every smile saved',
    tapeClass: 'washi-tape-gingham',
    icon: Image,
  },
  {
    id: 'story',
    chapter: 'Pages 03',
    title: 'Our Story',
    subtitle: 'Timeless chapters from our favourite laughs to every stroll.',
    note: 'always & forever',
    tapeClass: '',
    icon: Heart,
  },
  {
    id: 'letters',
    chapter: 'Sealed 04',
    title: 'Letters For You',
    subtitle: 'Four olive wax-sealed envelopes waiting to be opened.',
    note: 'open when needed',
    tapeClass: 'washi-tape-olive',
    icon: Mail,
  },
  {
    id: 'birthday',
    chapter: 'Wishes 05',
    title: 'Birthday Room',
    subtitle: 'Blow out the candles, catch confetti, and make a wish.',
    note: 'make it count',
    tapeClass: 'washi-tape-gingham',
    icon: Cake,
  },
  {
    id: 'surprise',
    chapter: 'Gift 06',
    title: 'A Little Surprise',
    subtitle: 'Untie the ribbon to reveal our special laughing photo.',
    note: 'save for last',
    tapeClass: '',
    icon: Gift,
  },
];

export function HomeScreen({
  onNavigate,
  player,
}: {
  onNavigate: (screen: ScreenId) => void;
  player: MusicPlayerController;
}) {
  const { home, senderName } = SCRAPBOOK_DATA;

  return (
    <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-24">
      {/* Decorative pressed florals & ink doodles gently framing the sides of the open scrapbook */}
      <RealRosesAccent className="hidden xl:block w-52 h-52 absolute top-6 -left-28 opacity-80 -rotate-12 pointer-events-none" />
      <RealRosesAccent className="hidden xl:block w-48 h-48 absolute top-44 -right-28 opacity-75 rotate-12 pointer-events-none" />
      <DoodleOliveSprig className="hidden lg:block w-32 h-12 absolute top-4 left-2 opacity-45 -rotate-6" />
      <DoodleWildflower className="hidden lg:block w-14 h-20 absolute top-[430px] -left-10 opacity-45 rotate-12" />
      <DoodleWildflower className="hidden lg:block w-14 h-20 absolute top-[390px] -right-10 opacity-45 -rotate-12 -scale-x-100" />

      {/* Open Handmade Beige & Darker Olive Scrapbook Double-Page Spread */}
      <div className="relative mb-12 animate-scrap-in">
        {/* Darker olive backing mat peeking beneath the open spread */}
        <div
          className="hidden sm:block absolute -inset-3 rounded-sm bg-[#3C492B]/26 border border-[#344026]/30 rotate-[0.8deg]"
          aria-hidden="true"
        />
        {/* Layered grid-paper note scrap peeking diagonally */}
        <div
          className="hidden sm:block absolute -inset-2 grid-note-scrap rotate-[-0.9deg] rounded-sm opacity-85"
          aria-hidden="true"
        />

        {/* Corner tape strips & wax seal anchoring the open spread */}
        <div
          className="washi-tape washi-tape-gingham -top-2.5 left-10 -rotate-3 hidden sm:block z-20"
          aria-hidden="true"
        />
        <div
          className="washi-tape washi-tape-olive -bottom-2.5 right-12 rotate-2 hidden sm:block z-20"
          aria-hidden="true"
        />

        <div className="relative shadow-[0_28px_62px_-20px_rgba(32,38,24,0.42)] rounded-sm overflow-hidden border border-[#384528]/28 bg-[#DFD6C2]">
          {/* Real flat-lay photograph of open stitched scrapbook with pressed olive branches & dried flowers */}
          <img
            src={VINTAGE_ASSETS.kraftSpread}
            alt=""
            referrerPolicy="no-referrer"
            className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 p-6 sm:p-10 lg:p-14 items-center bg-[#F4EFE4]/90 lg:bg-transparent">
            {/* LEFT PAGE: Tanishq's Solo B&W Portrait in a HORIZONTAL Polaroid + decorated left/right sides */}
            <div className="flex flex-col items-center justify-center relative py-3 px-2 sm:px-6">
              {/* Left side decorative collage (fills circled empty left space on all tablet/desktop widths!) */}
              <div
                className="pointer-events-none select-none hidden sm:flex flex-col items-start justify-between absolute left-0 lg:-left-6 top-0 bottom-0 w-36 lg:w-28 z-0"
                aria-hidden="true"
              >
                <div className="relative -ml-3 -mt-2">
                  <RealRosesAccent className="w-28 h-28 lg:w-24 lg:h-24 opacity-85 -rotate-12" />
                  <DoodleSparkle className="w-4 h-4 absolute top-2 right-2 opacity-80" />
                </div>
                <div className="ml-2 -rotate-6 opacity-90 lg:hidden">
                  <PostageStamp label="FOR YOU" sublabel="With Love" />
                </div>
                <div className="flex flex-col items-center ml-1 mb-1">
                  <DoodleWildflower className="w-11 h-16 opacity-75 animate-botanical-sway" />
                  <div className="w-10 h-0.5 bg-[#495736]/30 rounded-full mt-1" />
                </div>
              </div>

              {/* Right side decorative collage (fills circled empty right space on tablet widths!) */}
              <div
                className="pointer-events-none select-none hidden sm:flex lg:hidden flex-col items-end justify-between absolute right-0 top-0 bottom-0 w-36 z-0"
                aria-hidden="true"
              >
                <div className="flex flex-col items-end -mr-2 mt-0">
                  <DoodleOliveSprig className="w-24 h-10 opacity-70 -rotate-12" />
                  <RealRosesAccent className="w-24 h-24 opacity-80 rotate-12 -mt-2" />
                </div>
                <div className="mr-3 opacity-80 scale-[0.9]">
                  <VintagePostmark topText="FOR TANISHQ" centerText="Keepsake" />
                </div>
                <DoodleHeart className="w-5 h-5 mr-6 mb-3 opacity-75" />
              </div>

              {/* Compact mobile corner doodles so mobile also feels richly decorated */}
              <DoodleSparkle className="sm:hidden w-4 h-4 absolute top-0 left-2" />
              <DoodleHeart className="sm:hidden w-4 h-4 absolute top-1 right-2 opacity-75" />

              <div className="relative z-10 max-w-[320px] sm:max-w-[390px] w-full">
                {/* Antique brass paperclip pinning the top-left corner */}
                <PaperClip className="w-7 h-14 absolute -top-7 left-7 z-30 -rotate-6" />
                {/* Deep olive masking tape across the top-right */}
                <div className="washi-tape washi-tape-olive -top-2.5 right-7 rotate-3" aria-hidden="true" />
                {/* Real olive green wax seal */}
                <div className="absolute -bottom-4 -right-4 z-20 animate-stamp-press">
                  <RealWaxSeal className="w-12 h-12 sm:w-14 sm:h-14" />
                </div>

                {/* Layered dark-olive & grid-paper backing notes peeking behind the horizontal polaroid */}
                <div
                  className="absolute inset-0 bg-[#4A5837]/24 border border-[#344026]/28 rotate-[-2.6deg] -translate-x-2 translate-y-2 rounded-[2px]"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 grid-note-scrap rotate-[2.4deg] translate-x-2 translate-y-2 rounded-[2px]"
                  aria-hidden="true"
                />

                <div className="relative polaroid-frame -rotate-[1.2deg] hover:rotate-0 pb-5">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#2A2F24]">
                    <ScrapbookImage
                      src={home.featuredPhoto}
                      alt={home.featuredAlt}
                      className="w-full h-full object-cover object-[50%_38%]"
                      filterClass="photo-classic-bw"
                      fallbackLabel="Tanishq"
                    />
                  </div>
                  <p className="font-hand text-[1.9rem] text-[#333F24] text-center mt-3.5 px-1 leading-none">
                    {home.featuredCaption}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT PAGE: Handwritten birthday message with botanical doodles */}
            <div className="flex flex-col justify-between text-center lg:text-left px-1 sm:px-6 lg:pl-8 relative">
              <div className="hidden lg:block absolute -top-2 right-4">
                <VintagePostmark topText="FOR TANISHQ" centerText="Keepsake" />
              </div>

              <div className="p-2 sm:p-4 lg:p-0">
                <DoodleOliveSprig className="w-24 h-9 mx-auto lg:mx-0 mb-1 opacity-90" />
                <p className="font-hand text-3xl sm:text-[2.35rem] text-[#495736] leading-tight">
                  {home.greeting}
                </p>
                <h1 className="font-hand text-5xl sm:text-[3.7rem] text-[#2A331E] leading-[1.02]">
                  {home.title}
                </h1>
                <DoodleUnderline className="w-40 h-3 mx-auto lg:mx-0 mt-1 mb-4" />

                <p className="font-serif-editorial italic text-xl sm:text-[1.42rem] text-[#272D1E] leading-[1.68] max-w-md mx-auto lg:mx-0 mb-5">
                  {home.intro}
                </p>

                <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
                  <p className="font-hand text-3xl text-[#3A472A]">{home.closing}</p>
                  <DoodleHeart className="w-5 h-5" />
                </div>

                <DoodleFlourish className="w-36 h-5 mx-auto lg:mx-0 mb-3 opacity-80" />

                <div className="flex items-center justify-center lg:justify-between gap-4 pt-2 border-t border-[#3A472A]/24">
                  <span className="font-serif-editorial italic text-base text-[#4E583E]">
                    {senderName}
                  </span>
                  <RealWaxSeal className="w-10 h-10 hidden sm:block" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Music Bar featuring Tu Bole Main Boloon */}
      <div className="mb-12">
        <InlineMusicCard player={player} />
      </div>

      {/* Six Scrapbook Chapters */}
      <div className="mb-7 flex items-end justify-between gap-4 border-b border-[#475336]/20 pb-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-[#2C3123]">
            Inside Your Scrapbook
          </h2>
          <p className="font-serif-editorial italic text-lg text-[#5C624E]">
            Open any chapter below, or swipe left and right to turn pages.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <DoodleOliveSprig className="w-20 h-8 opacity-75" />
          <span className="font-hand text-2xl text-[#475336] whitespace-nowrap">
            made with love
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {CHAPTER_CARDS.map((card, index) => {
          const Icon = card.icon;
          const slightTilt = index % 2 === 0 ? 'hover:-rotate-[0.8deg]' : 'hover:rotate-[0.8deg]';
          const staggerDelay = `${index * 65}ms`;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              style={{ animationDelay: staggerDelay }}
              className={`group relative text-left torn-card-soft rounded-sm p-6 pt-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 ${slightTilt} cursor-pointer min-h-[190px] animate-scrap-in`}
            >
              {/* Washi tape pinning the top of every chapter card like a journal index */}
              <div
                className={`washi-tape ${card.tapeClass} -top-2.5 left-1/2 -translate-x-1/2 ${
                  index % 2 === 0 ? '-rotate-2' : 'rotate-2'
                }`}
                aria-hidden="true"
              />

              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#E6E8DC] text-[#475336] flex items-center justify-center border border-[#475336]/22">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#7A816B] group-hover:text-[#343E26] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <p className="text-[11px] tracking-[0.14em] uppercase text-[#5C624E] mb-1">
                  {card.chapter}
                </p>
                <h3 className="font-display text-2xl text-[#2C3123] group-hover:text-[#475336] transition-colors mb-1.5">
                  {card.title}
                </h3>
                <p className="text-sm text-[#5C624E] leading-relaxed">{card.subtitle}</p>
              </div>

              <div className="flex items-center justify-between gap-2 mt-4">
                <p className="font-hand text-2xl text-[#556340]">{card.note}</p>
                <DoodleSparkle className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
