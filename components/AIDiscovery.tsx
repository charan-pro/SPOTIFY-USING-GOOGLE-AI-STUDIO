
import React, { useState } from 'react';
import { Sparkles, Send, Loader2, Music } from 'lucide-react';
import { getAIRecommendation } from '../services/geminiService';
import { Song } from '../types';
import { MOCK_SONGS } from '../constants';
import SongCard from './SongCard';

interface AIDiscoveryProps {
  onPlaySong: (song: Song) => void;
  currentSong: Song | null;
}

const AIDiscovery: React.FC<AIDiscoveryProps> = ({ onPlaySong, currentSong }) => {
  const [mood, setMood] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ recommendation: string, songIds: string[] } | null>(null);

  const handleDiscovery = async () => {
    if (!mood.trim()) return;
    setIsGenerating(true);
    const recommendation = await getAIRecommendation(mood, MOCK_SONGS);
    setResult(recommendation);
    setIsGenerating(false);
  };

  const recommendedSongs = MOCK_SONGS.filter(s => result?.songIds.includes(s.id));

  return (
    <div className="p-8 max-w-4xl mx-auto flex flex-col gap-8 h-full">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <Sparkles className="w-8 h-8 text-indigo-400" />
          <h1 className="text-4xl font-extrabold text-white">AI Music Discovery</h1>
        </div>
        <p className="text-zinc-400 text-lg">
          Tell Gemini how you're feeling, and let it curate the perfect vibe from your library.
        </p>
      </div>

      <div className="relative group">
        <input 
          type="text" 
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          placeholder="I'm feeling like a rainy Sunday afternoon in Paris..."
          className="w-full bg-zinc-900/80 border border-zinc-700 rounded-2xl py-5 px-6 text-white text-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600 shadow-2xl"
          onKeyDown={(e) => e.key === 'Enter' && handleDiscovery()}
        />
        <button 
          onClick={handleDiscovery}
          disabled={isGenerating || !mood.trim()}
          className="absolute right-3 top-3 bottom-3 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 disabled:text-zinc-600 rounded-xl flex items-center justify-center gap-2 transition-all font-bold text-white shadow-lg"
        >
          {isGenerating ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Send className="w-5 h-5" />
              <span>Ask Gemini</span>
            </>
          )}
        </button>
      </div>

      {result && !isGenerating && (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-indigo-900/20 border border-indigo-500/30 p-6 rounded-2xl">
            <h2 className="text-indigo-400 font-bold mb-2 uppercase tracking-widest text-xs">Gemini's Insight</h2>
            <p className="text-zinc-200 text-lg leading-relaxed italic">
              "{result.recommendation}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedSongs.length > 0 ? recommendedSongs.map(song => (
              <SongCard 
                key={song.id} 
                song={song} 
                onPlay={onPlaySong} 
                isActive={currentSong?.id === song.id} 
              />
            )) : (
              <div className="col-span-full py-12 flex flex-col items-center justify-center text-zinc-500 gap-4">
                <Music className="w-12 h-12 opacity-20" />
                <p>Gemini thought of some songs, but they aren't in this demo's library yet.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {!result && !isGenerating && (
        <div className="mt-12">
          <h3 className="text-zinc-500 font-semibold mb-4 uppercase text-xs tracking-widest">Suggested Prompts</h3>
          <div className="flex flex-wrap gap-3">
            {[
              "Upbeat energy for a workout",
              "Cozy lo-fi beats for coding",
              "Nostalgic synthwave for a late drive",
              "Relaxing acoustic for reading"
            ].map(suggestion => (
              <button 
                key={suggestion}
                onClick={() => setMood(suggestion)}
                className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-white hover:border-zinc-600 transition-all text-sm"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIDiscovery;
