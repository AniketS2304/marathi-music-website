import React, { useState } from 'react';
import { getSongThumbnail } from '../utils/thumbnail';
import { Search, X, Play, Music } from 'lucide-react';

export default function SearchModal({ isOpen, onClose, songs, currentSong, onSelectSong }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredSongs = songs.filter((s) => {
    const q = query.toLowerCase().trim();
    return (
      s.title.toLowerCase().includes(q) ||
      (s.titleEnglish && s.titleEnglish.toLowerCase().includes(q)) ||
      s.artist.toLowerCase().includes(q) ||
      (s.artistEnglish && s.artistEnglish.toLowerCase().includes(q)) ||
      (s.album && s.album.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-player rounded-3xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden border border-white/15 shadow-2xl">
        
        {/* Header with Search Input */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center space-x-4">
          <Search className="w-5 h-5 text-white/60" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="गाणं, गायक किंवा अल्बम शोधा..."
            autoFocus
            className="w-full bg-transparent text-white placeholder-white/40 text-lg font-[var(--font-devanagari)] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-2 rounded-full glass-pill text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-2 no-scrollbar flex-1">
          <p className="text-xs uppercase tracking-wider text-white/50 mb-3 font-mono">
            {filteredSongs.length} गाणी सापडली
          </p>

          {filteredSongs.map((song) => {
            const isCurrent = currentSong?.id === song.id;
            return (
              <div
                key={song.id}
                onClick={() => {
                  onSelectSong(song);
                  onClose();
                }}
                className={`p-3 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                  isCurrent ? 'bg-rose-950/60 border border-rose-500/30' : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3.5 overflow-hidden">
                  <div className="w-11 h-11 rounded-xl overflow-hidden bg-rose-950/40 flex items-center justify-center border border-white/10 shrink-0">
                    {getSongThumbnail(song) ? (
                      <img
                        src={getSongThumbnail(song)}
                        alt={song.title}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    ) : (
                      <Music className="w-5 h-5 text-rose-300" />
                    )}
                  </div>
                  <div className="text-left overflow-hidden">
                    <h4 className={`text-base font-semibold truncate font-[var(--font-devanagari)] ${
                      isCurrent ? 'text-rose-300' : 'text-white'
                    }`}>
                      {song.title}
                    </h4>
                    <p className="text-xs text-white/60 truncate font-[var(--font-devanagari)]">
                      {song.artist} • {song.album}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  {song.category === 'evergreen' && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30">
                      🌿 अजरामर
                    </span>
                  )}
                  <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-rose-600 transition-colors">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
