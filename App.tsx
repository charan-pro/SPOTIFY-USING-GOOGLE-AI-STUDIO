
import React, { useState, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, User, Play, Search, Bell, Heart, Frown, Globe, Languages, ArrowLeft } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import SongCard from './components/SongCard';
import AIDiscovery from './components/AIDiscovery';
import { ViewType, Song } from './types';
import { MOCK_SONGS, MOCK_PLAYLISTS } from './constants';
import { getSongInsight } from './services/geminiService';

const CATEGORIES = [
  { id: 'telugu', label: 'Telugu', color: 'hsl(0, 65%, 45%)' },
  { id: 'tamil', label: 'Tamil', color: 'hsl(45, 65%, 45%)' },
  { id: 'hindi', label: 'Hindi', color: 'hsl(90, 65%, 45%)' },
  { id: 'english', label: 'English', color: 'hsl(135, 65%, 45%)' },
  { id: 'spanish', label: 'Spanish', color: 'hsl(180, 65%, 45%)' },
  { id: 'love', label: 'Love', color: 'hsl(225, 65%, 45%)' },
  { id: 'breakup', label: 'Breakup', color: 'hsl(270, 65%, 45%)' },
  { id: 'pop', label: 'Pop', color: 'hsl(315, 65%, 45%)' },
  { id: 'rock', label: 'Rock', color: 'hsl(10, 65%, 40%)' },
  { id: 'electronic', label: 'Electronic', color: 'hsl(160, 65%, 40%)' },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedSearchCategory, setSelectedSearchCategory] = useState<string | null>(null);
  const [currentSong, setCurrentSong] = useState<Song | null>(MOCK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [songInsight, setSongInsight] = useState<string | null>(null);

  const handlePlaySong = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const handleNext = useCallback(() => {
    const currentIndex = MOCK_SONGS.findIndex(s => s.id === currentSong?.id);
    const nextIndex = (currentIndex + 1) % MOCK_SONGS.length;
    setCurrentSong(MOCK_SONGS[nextIndex]);
    setIsPlaying(true);
  }, [currentSong]);

  const handlePrevious = useCallback(() => {
    const currentIndex = MOCK_SONGS.findIndex(s => s.id === currentSong?.id);
    const prevIndex = (currentIndex - 1 + MOCK_SONGS.length) % MOCK_SONGS.length;
    setCurrentSong(MOCK_SONGS[prevIndex]);
    setIsPlaying(true);
  }, [currentSong]);

  // Fetch AI insight for the new song
  useEffect(() => {
    if (currentSong) {
      getSongInsight(currentSong).then(setSongInsight);
    }
  }, [currentSong]);

  // Reset category when switching views
  useEffect(() => {
    setSelectedSearchCategory(null);
  }, [currentView]);

  const filterByGenre = (genreStr: string) => 
    MOCK_SONGS.filter(s => s.genre.toLowerCase().includes(genreStr.toLowerCase()));

  const renderContent = () => {
    switch (currentView) {
      case 'ai-discovery':
        return <AIDiscovery onPlaySong={handlePlaySong} currentSong={currentSong} />;
      
      case 'search':
        if (selectedSearchCategory) {
          const cat = CATEGORIES.find(c => c.id === selectedSearchCategory);
          const filteredSongs = filterByGenre(selectedSearchCategory);
          
          return (
            <div className="p-8 animate-in fade-in duration-300">
              <button 
                onClick={() => setSelectedSearchCategory(null)}
                className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors font-bold"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to categories</span>
              </button>
              
              <div className="flex items-end gap-6 mb-10">
                <div 
                  className="w-48 h-48 rounded-lg shadow-2xl flex items-center justify-center"
                  style={{ backgroundColor: cat?.color }}
                >
                  <Search className="w-20 h-20 text-white/30" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-widest text-zinc-400 mb-2">Category</h4>
                  <h1 className="text-7xl font-black tracking-tighter text-white">{cat?.label}</h1>
                  <p className="text-zinc-400 mt-4 font-medium">{filteredSongs.length} songs in this collection</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {filteredSongs.length > 0 ? (
                  filteredSongs.map(song => (
                    <SongCard 
                      key={song.id} 
                      song={song} 
                      onPlay={handlePlaySong} 
                      isActive={currentSong?.id === song.id} 
                    />
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center text-zinc-500">
                    <p className="text-xl">No songs found for this category yet.</p>
                  </div>
                )}
              </div>
            </div>
          );
        }

        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold mb-8">Browse All Categories</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {CATEGORIES.map((cat) => (
                <div 
                  key={cat.id} 
                  onClick={() => setSelectedSearchCategory(cat.id)}
                  style={{ backgroundColor: cat.color }}
                  className="aspect-square rounded-xl p-4 relative overflow-hidden cursor-pointer hover:scale-[1.05] transition-all shadow-lg active:scale-95 group"
                >
                  <span className="text-2xl font-bold text-white tracking-tighter">{cat.label}</span>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rotate-12 flex items-center justify-center group-hover:rotate-[25deg] transition-transform duration-500">
                    <Search className="w-12 h-12 text-white/20" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'home':
      default:
        const teluguSongs = filterByGenre('telugu');
        const tamilSongs = filterByGenre('tamil');
        const hindiSongs = filterByGenre('hindi');
        const loveSongs = filterByGenre('love');
        const breakupSongs = filterByGenre('breakup');

        return (
          <div className="p-8 flex flex-col gap-12 max-w-[1400px] mx-auto">
            {/* Hero Section */}
            <div className="relative h-80 rounded-2xl overflow-hidden group shadow-2xl">
              <img 
                src="https://picsum.photos/seed/spotify_hero/1400/600" 
                alt="Banner" 
                className="w-full h-full object-cover brightness-[0.4] group-hover:scale-110 transition-transform duration-[2000ms]"
              />
              <div className="absolute inset-0 p-10 flex flex-col justify-end gap-3 bg-gradient-to-t from-black via-black/20 to-transparent">
                <div className="flex items-center gap-2">
                   <div className="w-6 h-6 bg-[#1DB954] rounded-full flex items-center justify-center">
                      <Globe className="w-3 h-3 text-black" />
                   </div>
                   <span className="text-xs font-black uppercase tracking-widest text-[#1DB954]">Global Trending</span>
                </div>
                <h1 className="text-7xl font-black text-white tracking-tighter">Your Daily Mix</h1>
                <p className="text-zinc-300 text-lg max-w-xl font-medium">A curated selection of Telugu, Tamil, Hindi, Spanish, and English hits based on your mood.</p>
                <div className="flex items-center gap-5 mt-6">
                  <button 
                    onClick={() => handlePlaySong(MOCK_SONGS[0])}
                    className="h-16 px-8 bg-[#1DB954] rounded-full flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl active:scale-95"
                  >
                    <Play className="text-black fill-current w-6 h-6" />
                    <span className="text-black font-bold text-lg">Play Now</span>
                  </button>
                  <button className="h-16 px-8 border-2 border-zinc-500 rounded-full text-white font-bold hover:border-white hover:bg-white/10 transition-all active:scale-95">
                    Save to Library
                  </button>
                </div>
              </div>
            </div>

            {/* AI Insights Bar */}
            {songInsight && currentSong && (
              <div className="bg-gradient-to-r from-zinc-900 to-[#1DB954]/10 p-6 rounded-2xl border border-white/5 flex items-center gap-6 animate-in slide-in-from-left-4 duration-700 shadow-lg">
                <div className="w-14 h-14 bg-[#1DB954]/20 rounded-xl flex items-center justify-center shrink-0 border border-[#1DB954]/20">
                  <Languages className="text-[#1DB954] w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-[#1DB954] uppercase tracking-widest mb-1">Spotify AI Insight</h4>
                  <p className="text-base text-zinc-200 leading-relaxed font-medium italic">"Did you know? {songInsight}"</p>
                </div>
              </div>
            )}

            {/* Categorized Sections */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black tracking-tight">Telugu Hits</h2>
                <button onClick={() => { setCurrentView('search'); setSelectedSearchCategory('telugu'); }} className="text-zinc-400 hover:underline text-sm font-bold">Show all</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {teluguSongs.slice(0, 5).map(song => (
                  <SongCard key={song.id} song={song} onPlay={handlePlaySong} isActive={currentSong?.id === song.id} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black tracking-tight">Tamil Melodies</h2>
                <button onClick={() => { setCurrentView('search'); setSelectedSearchCategory('tamil'); }} className="text-zinc-400 hover:underline text-sm font-bold">Show all</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {tamilSongs.slice(0, 5).map(song => (
                  <SongCard key={song.id} song={song} onPlay={handlePlaySong} isActive={currentSong?.id === song.id} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black tracking-tight">Bollywood Favorites</h2>
                <button onClick={() => { setCurrentView('search'); setSelectedSearchCategory('hindi'); }} className="text-zinc-400 hover:underline text-sm font-bold">Show all</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {hindiSongs.slice(0, 5).map(song => (
                  <SongCard key={song.id} song={song} onPlay={handlePlaySong} isActive={currentSong?.id === song.id} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black tracking-tight">Global Love Anthems</h2>
                <button onClick={() => { setCurrentView('search'); setSelectedSearchCategory('love'); }} className="text-zinc-400 hover:underline text-sm font-bold">Show all</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {loveSongs.slice(0, 5).map(song => (
                  <SongCard key={song.id} song={song} onPlay={handlePlaySong} isActive={currentSong?.id === song.id} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black tracking-tight">Heartbreak & Healing</h2>
                <button onClick={() => { setCurrentView('search'); setSelectedSearchCategory('breakup'); }} className="text-zinc-400 hover:underline text-sm font-bold">Show all</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {breakupSongs.slice(0, 5).map(song => (
                  <SongCard key={song.id} song={song} onPlay={handlePlaySong} isActive={currentSong?.id === song.id} />
                ))}
              </div>
            </section>

            <div className="h-10"></div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-black text-white">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentView={currentView} setView={setCurrentView} />
        
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-800/40 via-black to-black relative scroll-smooth">
          <header className="sticky top-0 h-16 flex items-center justify-between px-8 bg-black/60 backdrop-blur-xl z-40 border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => selectedSearchCategory ? setSelectedSearchCategory(null) : setCurrentView('home')}
                  className="p-2 bg-black/60 rounded-full text-zinc-400 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button className="p-2 bg-black/60 rounded-full text-zinc-400 hover:text-white transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              {currentView === 'search' && !selectedSearchCategory && (
                <div className="relative ml-4 animate-in slide-in-from-left-2 duration-300">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder="Search music, artists, genres..." 
                    className="bg-zinc-800/80 border-none rounded-full py-2 pl-10 pr-4 w-96 text-sm focus:ring-2 focus:ring-[#1DB954]/50 transition-all outline-none"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-6">
              <button className="hidden md:block bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold hover:scale-105 transition-transform active:scale-95">
                Explore Premium
              </button>
              <button className="p-2 bg-black/60 rounded-full text-zinc-400 hover:text-white transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#1DB954] rounded-full border border-black"></span>
              </button>
              <button className="flex items-center gap-2 p-1 pl-1 pr-3 bg-black/60 rounded-full border border-zinc-800 hover:bg-zinc-800 transition-colors">
                <div className="w-7 h-7 bg-zinc-700 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold">User</span>
              </button>
            </div>
          </header>

          {renderContent()}
        </main>
      </div>

      <Player 
        currentSong={currentSong} 
        isPlaying={isPlaying} 
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </div>
  );
};

export default App;
