
import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Repeat, 
  Shuffle, 
  Volume2, 
  Volume1, 
  VolumeX, 
  Maximize2, 
  ListMusic 
} from 'lucide-react';
import { Song } from '../types';

interface PlayerProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

const Player: React.FC<PlayerProps> = ({ 
  currentSong, 
  isPlaying, 
  onPlayPause, 
  onNext, 
  onPrevious 
}) => {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const currentTime = audioRef.current ? audioRef.current.currentTime : 0;
  const duration = audioRef.current ? audioRef.current.duration : 0;

  return (
    <div className="h-24 bg-black border-t border-zinc-900 px-4 flex items-center justify-between z-50">
      {/* Audio Element */}
      {currentSong && (
        <audio 
          ref={audioRef}
          src={currentSong.audioUrl}
          onTimeUpdate={handleTimeUpdate}
          onEnded={onNext}
          autoPlay={isPlaying}
        />
      )}

      {/* Now Playing Info */}
      <div className="flex items-center w-1/3 min-w-[180px]">
        {currentSong ? (
          <>
            <img 
              src={currentSong.coverUrl} 
              alt={currentSong.title} 
              className="w-14 h-14 rounded shadow-lg mr-4"
            />
            <div className="flex flex-col">
              <span className="text-white text-sm font-semibold hover:underline cursor-pointer truncate">
                {currentSong.title}
              </span>
              <span className="text-zinc-400 text-xs hover:underline cursor-pointer truncate">
                {currentSong.artist}
              </span>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-zinc-800 rounded"></div>
            <div className="flex flex-col gap-1">
              <div className="w-24 h-3 bg-zinc-800 rounded"></div>
              <div className="w-16 h-2 bg-zinc-800 rounded"></div>
            </div>
          </div>
        )}
      </div>

      {/* Playback Controls */}
      <div className="flex flex-col items-center max-w-[40%] w-full">
        <div className="flex items-center gap-6 mb-2">
          <Shuffle className="w-4 h-4 text-zinc-400 hover:text-white cursor-pointer" />
          <SkipBack 
            className="w-5 h-5 text-zinc-400 hover:text-white cursor-pointer fill-current" 
            onClick={onPrevious}
          />
          <button 
            onClick={onPlayPause}
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-black fill-current" />
            ) : (
              <Play className="w-5 h-5 text-black fill-current ml-1" />
            )}
          </button>
          <SkipForward 
            className="w-5 h-5 text-zinc-400 hover:text-white cursor-pointer fill-current"
            onClick={onNext}
          />
          <Repeat className="w-4 h-4 text-zinc-400 hover:text-white cursor-pointer" />
        </div>
        
        <div className="flex items-center gap-2 w-full">
          <span className="text-[10px] text-zinc-400 w-8 text-right">{formatTime(currentTime)}</span>
          <input 
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="flex-1 h-1 bg-zinc-600 rounded-lg appearance-none cursor-pointer accent-white hover:accent-green-500"
          />
          <span className="text-[10px] text-zinc-400 w-8">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center justify-end gap-3 w-1/3">
        <ListMusic className="w-4 h-4 text-zinc-400 hover:text-white cursor-pointer" />
        <div className="flex items-center gap-2 w-32">
          {volume > 50 ? (
            <Volume2 className="w-4 h-4 text-zinc-400" />
          ) : volume > 0 ? (
            <Volume1 className="w-4 h-4 text-zinc-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-zinc-400" />
          )}
          <input 
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => {
              const v = Number(e.target.value);
              setVolume(v);
              if (audioRef.current) audioRef.current.volume = v / 100;
            }}
            className="w-full h-1 bg-zinc-600 rounded-lg appearance-none cursor-pointer accent-white hover:accent-green-500"
          />
        </div>
        <Maximize2 className="w-4 h-4 text-zinc-400 hover:text-white cursor-pointer" />
      </div>
    </div>
  );
};

export default Player;
