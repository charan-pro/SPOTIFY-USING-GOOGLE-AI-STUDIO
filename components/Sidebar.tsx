
import React from 'react';
import { Home, Search, Library, Sparkles, PlusSquare, Heart, Music } from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'library', label: 'Your Library', icon: Library },
    { id: 'ai-discovery', label: 'AI DJ Discovery', icon: Sparkles },
  ];

  return (
    <div className="w-64 bg-black flex flex-col h-full p-6 gap-6 overflow-hidden border-r border-zinc-900">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 bg-[#1DB954] rounded-full flex items-center justify-center">
          <Music className="text-black w-5 h-5 fill-current" />
        </div>
        <span className="font-bold text-2xl tracking-tighter">Spotify</span>
      </div>

      <nav className="flex flex-col gap-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as ViewType)}
            className={`flex items-center gap-4 transition-colors duration-200 hover:text-white ${
              currentView === item.id ? 'text-white font-bold' : 'text-zinc-400'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-sm font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="flex flex-col gap-4 mt-8">
        <button className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors duration-200">
          <div className="p-1 bg-zinc-400 rounded-sm">
            <PlusSquare className="text-black w-5 h-5" />
          </div>
          <span className="text-sm font-semibold">Create Playlist</span>
        </button>
        <button className="flex items-center gap-4 text-zinc-400 hover:text-white transition-colors duration-200">
          <div className="p-1 bg-gradient-to-br from-indigo-700 to-zinc-400 rounded-sm">
            <Heart className="text-white w-5 h-5 fill-white" />
          </div>
          <span className="text-sm font-semibold">Liked Songs</span>
        </button>
      </div>

      <div className="mt-auto border-t border-zinc-800 pt-4">
        <p className="text-[10px] text-zinc-500 uppercase tracking-widest mb-4">Your Playlists</p>
        <div className="flex flex-col gap-3 overflow-y-auto max-h-48 scrollbar-hide">
          <span className="text-zinc-400 text-sm hover:text-white cursor-pointer truncate">Telugu Melodies 2024</span>
          <span className="text-zinc-400 text-sm hover:text-white cursor-pointer truncate">Spanish Pasion</span>
          <span className="text-zinc-400 text-sm hover:text-white cursor-pointer truncate">Hindi Lo-Fi</span>
          <span className="text-zinc-400 text-sm hover:text-white cursor-pointer truncate">Tamil Rock</span>
          <span className="text-zinc-400 text-sm hover:text-white cursor-pointer truncate">Breakup Healing</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
