import { ArrowLeft, Home } from 'lucide-react';
import { type ScreenId } from '../data/scrapbookData';

const NAV_LINKS: { id: ScreenId; label: string }[] = [
  { id: 'movie', label: 'Movie' },
  { id: 'memories', label: 'Memories' },
  { id: 'story', label: 'Story' },
  { id: 'letters', label: 'Letters' },
  { id: 'birthday', label: 'Birthday' },
];

export function TopNav({
  currentScreen,
  onNavigate,
  onBack,
}: {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onBack: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#F5F0E4]/92 backdrop-blur-md border-b border-[#475336]/16">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line cursive wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-hand text-2xl sm:text-[1.9rem] text-[#2E3920] hover:text-[#4F5D3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer leading-none"
        >
          Just for You
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Chapters">
          {NAV_LINKS.map((link) => {
            const active = currentScreen === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b cursor-pointer ${
                  active
                    ? 'text-[#27301C] border-[#3A472A]'
                    : 'text-[#4E583E] border-transparent hover:text-[#27301C] hover:border-[#6B7A54]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary navigation action */}
        <div className="flex items-center shrink-0">
          {currentScreen === 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate('surprise')}
              className="px-4 py-1.5 text-xs font-medium bg-[#3A472A] text-[#FAF6EC] rounded-sm hover:bg-[#29331D] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              Open Surprise
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="px-3.5 py-1.5 text-xs font-medium bg-[#E2DAC7] text-[#27301C] hover:bg-[#D5CCB5] border border-[#3A472A]/26 rounded-sm transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

/** Compact bottom page indicator bar */
export function BottomPager({
  currentIndex,
  total,
  labels,
  onSelectIndex,
  onHome,
}: {
  currentIndex: number;
  total: number;
  labels: string[];
  onSelectIndex: (idx: number) => void;
  onHome: () => void;
}) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 h-12 bg-[#F4EFE2]/94 backdrop-blur-md border-t border-[#3A472A]/22 px-3 sm:px-6">
      <div className="max-w-6xl mx-auto h-full flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onHome}
          aria-label="Go to keepsake card home"
          className="flex items-center gap-1.5 text-xs font-medium text-[#3A472A] hover:text-[#27301C] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] px-1"
        >
          <Home className="w-4 h-4" />
          <span className="hidden sm:inline">Home</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Page indicators">
          {Array.from({ length: total }, (_, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to ${labels[idx]}`}
                onClick={() => onSelectIndex(idx)}
                className="h-8 flex items-center justify-center px-0.5 cursor-pointer group"
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    active
                      ? 'w-5 h-1.5 bg-[#3A472A]'
                      : 'w-1.5 h-1.5 bg-[#3A472A]/30 group-hover:bg-[#3A472A]/65'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-medium text-[#4E583E] tabular-nums whitespace-nowrap shrink-0">
          {currentIndex + 1} / {total}
        </span>
      </div>
    </footer>
  );
}
