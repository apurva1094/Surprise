import { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../data/scrapbookData';
import {
  DoodleOliveSprig,
  DoodleSparkle,
  PaperClip,
  RealRosesAccent,
  RealWaxSeal,
} from '../components/ScrapbookDecor';

function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MovieScreen() {
  const reel = SCRAPBOOK_DATA.movieReels[0];
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(reel.durationSeconds);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      void videoRef.current.play().catch(() => setIsPlaying(false));
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = () => setIsPlaying((prev) => !prev);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setElapsed(val);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
  };

  const toggleFullscreen = () => {
    if (!stageRef.current) return;
    if (!document.fullscreenElement) {
      void stageRef.current.requestFullscreen?.().catch(() => {
        setIsFullscreen((prev) => !prev);
      });
    } else {
      void document.exitFullscreen?.();
    }
  };

  const effectiveDuration = duration || reel.durationSeconds || 1;
  const progressPct = Math.min(100, (elapsed / effectiveDuration) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-24">
      <div className="relative torn-card-soft rounded-sm px-5 py-4 sm:px-7 sm:py-5 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="washi-tape washi-tape-gingham -top-2.5 left-8 -rotate-2 hidden sm:block" aria-hidden="true" />
        <div>
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[#3A472A] mb-1">
            Chapter 01 · Screening Room
          </p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#23291A] tracking-tight">
            Our Movie
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <DoodleOliveSprig className="w-20 h-8 opacity-85 hidden sm:block" />
          <p className="font-hand text-3xl text-[#3A472A]">our favourite clip</p>
        </div>
      </div>

      {/* Single Real Video Cinema Frame mounted in Olive-Beige Scrapbook Mat */}
      <div className="relative mb-10 animate-scrap-in">
        <div
          className="hidden sm:block absolute -inset-2 grid-note-scrap rotate-[-0.8deg] rounded-sm opacity-75"
          aria-hidden="true"
        />
        <PaperClip className="hidden sm:block w-7 h-14 absolute -top-7 left-10 z-30 -rotate-6" />
        <div className="washi-tape washi-tape-gingham -top-2.5 right-14 rotate-2 hidden sm:block" aria-hidden="true" />
        <div className="hidden sm:block absolute -bottom-4 -right-4 z-20 animate-stamp-press">
          <RealWaxSeal className="w-14 h-14" />
        </div>

        <div
          ref={stageRef}
          className={`relative olive-mat-card p-3 sm:p-5 rounded-sm ${
            isFullscreen ? 'flex flex-col justify-center bg-[#23291B]' : ''
          }`}
        >
          <div className="bg-[#23281C] rounded-sm overflow-hidden shadow-inner">
            <div className="relative aspect-video w-full overflow-hidden bg-[#161A12] flex items-center justify-center">
              <video
                ref={videoRef}
                src={reel.videoSrc}
                poster={reel.posterSrc}
                className="w-full h-full object-contain bg-[#161A12] cursor-pointer"
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => {
                  if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
                    setDuration(e.currentTarget.duration);
                  }
                }}
                onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
                onEnded={() => setIsPlaying(false)}
                onClick={togglePlay}
              />
              {!isPlaying && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play video"
                  className="absolute inset-0 flex items-center justify-center bg-[#181D13]/22 cursor-pointer group"
                >
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F5F0E4]/94 text-[#3B462B] flex items-center justify-center shadow-2xl transition-transform group-hover:scale-105">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1" />
                  </span>
                </button>
              )}
            </div>

            {/* Transport Bar */}
            <div className="bg-[#2E3624] px-4 sm:px-6 py-4 text-[#F3EEE1]">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs tabular-nums text-[#D8DEC9] w-11">
                  {formatTime(elapsed)}
                </span>
                <div className="relative flex-1 flex items-center">
                  <div className="w-full h-1 bg-[#F3EEE1]/22 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#C8BA98] transition-all duration-200"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={effectiveDuration}
                    step={0.1}
                    value={elapsed}
                    onChange={handleSeek}
                    aria-label="Seek video timeline"
                    className="absolute inset-0 w-full opacity-0 cursor-pointer"
                  />
                </div>
                <span className="text-xs tabular-nums text-[#D8DEC9] w-11 text-right">
                  {formatTime(effectiveDuration)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="font-display text-lg sm:text-xl text-[#F7F3E9] truncate">
                    {reel.title}
                  </h2>
                  <p className="text-xs text-[#D5DCC6] truncate">{reel.caption}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="w-10 h-10 rounded-full bg-[#F2ECE0] text-[#343E26] hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
                    className="w-9 h-9 rounded-sm flex items-center justify-center text-[#F2ECE0] hover:bg-[#FAF6EC]/12 transition-colors cursor-pointer"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Keepsake Placeholder Card for Upcoming Videos */}
      <div className="parchment-sheet torn-card-soft rounded-sm px-6 py-9 text-center relative overflow-hidden">
        <RealRosesAccent className="w-28 h-28 opacity-80 absolute -bottom-6 -left-6" />
        <DoodleSparkle className="w-4 h-4 absolute top-5 right-8" />
        <p className="font-hand text-3xl text-[#3B462B] mb-1">More reels coming soon…</p>
        <p className="font-serif-editorial italic text-lg text-[#5C624E] max-w-md mx-auto">
          Whenever you send more clips, they will join this screening room right beside our first favourite ride.
        </p>
      </div>
    </div>
  );
}
