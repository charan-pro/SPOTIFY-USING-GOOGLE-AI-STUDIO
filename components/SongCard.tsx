
import React from 'react';
import { Play } from 'lucide-react';
import { Song } from '../types';

interface SongCardProps {
  song: Song;
  onPlay: (song: Song) => void;
  isActive: boolean;
}

const SongCard: React.FC<SongCardProps> = ({ song, onPlay, isActive }) => {
  return (
    <div 
      className={`group p-4 bg-zinc-900/40 hover:bg-zinc-800/60 rounded-lg transition-all duration-300 cursor-pointer relative ${
        isActive ? 'bg-zinc-800' : ''
      }`}
      onClick={() => onPlay(song)}
    >
      <div className="relative mb-4">
        <img 
          src={song.coverUrl} 
          alt={song.title} 
          className="w-full aspect-square object-cover rounded shadow-xl"
        />
        <button 
          className={`absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-110 active:scale-95 ${
            isActive ? 'opacity-100 translate-y-0' : ''
          }`}
        >
          <Play className="w-6 h-6 text-black fill-current ml-1" />
        </button>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className={`font-bold truncate ${isActive ? 'text-green-500' : 'text-white'}`}>
          {song.title}
        </h3>
        <p className="text-zinc-400 text-sm truncate">{song.artist}</p>
      </div>
    </div>
  );
};

export default SongCard;
