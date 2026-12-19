import { useCallback, useEffect, useRef, useState } from 'react';
import { SCREEN_ORDER, type ScreenId } from './data/scrapbookData';
import { FloatingMusicPlayer, useMusicPlayer } from './components/MusicPlayer';
import { BottomPager, TopNav } from './components/TopNav';
import { LayeredBackdrop } from './components/ScrapbookDecor';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MovieScreen } from './screens/MovieScreen';
import { MemoriesScreen } from './screens/MemoriesScreen';
import { StoryScreen } from './screens/StoryScreen';
import { LettersScreen } from './screens/LettersScreen';
import { BirthdayScreen } from './screens/BirthdayScreen';
import { SurpriseScreen } from './screens/SurpriseScreen';

type Direction = 'next' | 'prev' | 'fade';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('welcome');
  const [direction, setDirection] = useState<Direction>('fade');
  const [history, setHistory] = useState<ScreenId[]>([]);
  const player = useMusicPlayer();

  // Horizontal swipe gesture tracking
  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);

  const currentIndex = SCREEN_ORDER.findIndex((s) => s.id === currentScreen);

  const navigateTo = useCallback(
    (target: ScreenId, pushHistory = true) => {
      if (target === currentScreen) return;
      const targetIndex = SCREEN_ORDER.findIndex((s) => s.id === target);
      if (targetIndex > currentIndex) {
        setDirection('next');
      } else if (targetIndex < currentIndex) {
        setDirection('prev');
      } else {
        setDirection('fade');
      }
      if (pushHistory) {
        setHistory((prev) => [...prev.slice(-12), currentScreen]);
      }
      setCurrentScreen(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentScreen, currentIndex]
  );

  const handleBack = useCallback(() => {
    if (history.length > 0) {
      const prevScreen = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setDirection('prev');
      setCurrentScreen(prevScreen);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigateTo('home', false);
    }
  }, [history, navigateTo]);

  // Keyboard arrow navigation between screens when not typing or in modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.closest('[role="dialog"]'))
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && currentIndex < SCREEN_ORDER.length - 1) {
        navigateTo(SCREEN_ORDER[currentIndex + 1].id);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        navigateTo(SCREEN_ORDER[currentIndex - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, navigateTo]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const el = e.target as HTMLElement | null;
    const shouldIgnore = Boolean(
      el?.closest('[data-swipe-ignore="true"], input, textarea, [role="dialog"]')
    );
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      ignore: shouldIgnore,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignore || e.changedTouches.length !== 1) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;

    // Require clear horizontal intent so vertical scrolling never triggers page switch
    if (Math.abs(dx) < 68 || Math.abs(dx) < Math.abs(dy) * 1.45) return;

    if (dx < 0 && currentIndex < SCREEN_ORDER.length - 1) {
      navigateTo(SCREEN_ORDER[currentIndex + 1].id);
    } else if (dx > 0 && currentIndex > 0) {
      navigateTo(SCREEN_ORDER[currentIndex - 1].id);
    }
  };

  const transitionClass =
    direction === 'next'
      ? 'animate-page-next'
      : direction === 'prev'
      ? 'animate-page-prev'
      : 'animate-page-fade';

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onEnter={() => navigateTo('home')} player={player} />;
      case 'home':
        return <HomeScreen onNavigate={(s) => navigateTo(s)} player={player} />;
      case 'movie':
        return <MovieScreen />;
      case 'memories':
        return <MemoriesScreen />;
      case 'story':
        return <StoryScreen />;
      case 'letters':
        return <LettersScreen />;
      case 'birthday':
        return <BirthdayScreen player={player} />;
      case 'surprise':
        return <SurpriseScreen />;
    }
  };

  const isWelcome = currentScreen === 'welcome';

  return (
    <div
      className="min-h-[100dvh] w-full paper-canvas text-[#2C3123] relative overflow-x-clip"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Subtle paper grain overlay across the whole experience */}
      <div className="film-grain" aria-hidden="true" />

      {/* Multi-layered vintage olive green & beige torn-paper & botanical backdrop */}
      <LayeredBackdrop />

      {!isWelcome && (
        <TopNav
          currentScreen={currentScreen}
          onNavigate={(screen) => navigateTo(screen)}
          onBack={handleBack}
        />
      )}

      <main key={currentScreen} className={`relative z-10 ${transitionClass}`}>
        {renderScreen()}
      </main>

      {!isWelcome && (
        <>
          <FloatingMusicPlayer player={player} />
          <BottomPager
            currentIndex={currentIndex}
            total={SCREEN_ORDER.length}
            labels={SCREEN_ORDER.map((s) => s.label)}
            onSelectIndex={(idx) => navigateTo(SCREEN_ORDER[idx].id)}
            onHome={() => navigateTo('home')}
          />
        </>
      )}
    </div>
  );
}
