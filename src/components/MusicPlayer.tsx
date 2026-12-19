import { useEffect, useRef, useState } from 'react';
import { Disc3, Pause, Play } from 'lucide-react';
import { SCRAPBOOK_DATA } from '../data/scrapbookData';

export interface MusicPlayerController {
  isPlaying: boolean;
  startPlayback: () => void;
  togglePlay: () => void;
  songTitle: string;
  singer: string;
}

export function useMusicPlayer(): MusicPlayerController {
  const { featuredSong } = SCRAPBOOK_DATA;
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(featuredSong.audioSrc);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.85;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [featuredSong.audioSrc]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    if (isPlaying) {
      void audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  return {
    isPlaying,
    startPlayback: () => setIsPlaying(true),
    togglePlay: () => setIsPlaying((prev) => !prev),
    songTitle: featuredSong.title,
    singer: featuredSong.singer,
  };
}

/** Clean minimal inline music card: ONLY song name, singer name & play/pause button */
export function InlineMusicCard({ player }: { player: MusicPlayerController }) {
  return (
    <div className="torn-card-soft rounded-sm px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-4 relative">
      <div
        className="washi-tape washi-tape-olive -top-2.5 left-8 -rotate-2 hidden sm:block"
        aria-hidden="true"
      />
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <div
          className={`w-11 h-11 rounded-full bg-[#333F24] text-[#EAE4D4] flex items-center justify-center shrink-0 border border-[#9C8354]/55 ${
            player.isPlaying ? 'animate-vinyl' : ''
          }`}
          aria-hidden="true"
        >
          <Disc3 className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <p className="font-serif-editorial text-xl sm:text-[1.4rem] font-medium text-[#272D1F] truncate leading-snug">
            {player.songTitle}
          </p>
          <p className="text-xs sm:text-sm text-[#4F5D3A] truncate">{player.singer}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={player.togglePlay}
        aria-label={player.isPlaying ? 'Pause song' : 'Play song'}
        className="w-11 h-11 rounded-full bg-[#3B472B] text-[#FAF6EC] hover:bg-[#2B351E] flex items-center justify-center transition-colors shadow-sm shrink-0 cursor-pointer"
      >
        {player.isPlaying ? <Pause className="w-4.5 h-4.5" /> : <Play className="w-4.5 h-4.5 ml-0.5" />}
      </button>
    </div>
  );
}

/** Persistent compact floating player: ONLY song name, singer name & play/pause button */
export function FloatingMusicPlayer({ player }: { player: MusicPlayerController }) {
  return (
    <div className="fixed bottom-16 right-4 sm:bottom-5 sm:right-5 z-40">
      <div className="flex items-center gap-2.5 bg-[#FAF6EC]/96 backdrop-blur-md border border-[#3B472B]/28 rounded-sm pl-2 pr-3.5 py-1.5 shadow-[0_12px_28px_-12px_rgba(32,38,24,0.38)]">
        <button
          type="button"
          onClick={player.togglePlay}
          aria-label={player.isPlaying ? 'Pause song' : 'Play song'}
          className="w-9 h-9 rounded-full bg-[#3B472B] text-[#FAF6EC] hover:bg-[#2B351E] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          {player.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>

        <div className="min-w-0 max-w-[155px] sm:max-w-[190px]">
          <p className="text-[12px] font-medium text-[#272D1F] truncate leading-tight">
            {player.songTitle}
          </p>
          <p className="text-[10.5px] text-[#4F5D3A] truncate leading-tight mt-0.5">
            {player.singer}
          </p>
        </div>

        <Disc3
          className={`w-4 h-4 text-[#4F5D3A] shrink-0 ${player.isPlaying ? 'animate-vinyl' : 'opacity-60'}`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
