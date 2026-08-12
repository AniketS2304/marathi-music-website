import React, { useState } from 'react';
import { getSongThumbnail } from '../utils/thumbnail';
import { X, Play, Music, ArrowLeft } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export default function CategoryModal({ isOpen, onClose, songs, currentSong, onSelectSong }) {
  const [selectedCatId, setSelectedCatId] = useState(null);

  if (!isOpen) return null;

  const selectedCategory = CATEGORIES.find(c => c.id === selectedCatId);
  const categorySongs = selectedCatId ? songs.filter(s => s.category === selectedCatId) : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-player rounded-3xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden border border-white/15 shadow-2xl">
        
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedCatId && (
              <button
                onClick={() => setSelectedCatId(null)}
                className="p-2 rounded-full glass-pill text-white/80 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <div>
              <h2 className="text-xl font-bold text-white font-[var(--font-devanagari)]">
                {selectedCategory ? `${selectedCategory.icon} ${selectedCategory.title}` : 'संगीत प्रकार (Categories)'}
              </h2>
              <p className="text-xs text-white/60 font-[var(--font-devanagari)]">
                {selectedCategory ? selectedCategory.subtitle : 'तुमच्या आवडीनुसार गाणी निवडा'}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setSelectedCatId(null);
              onClose();
            }}
            className="p-2 rounded-full glass-pill text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4 no-scrollbar flex-1">
          {!selectedCatId ? (
            /* Category Cards Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CATEGORIES.map((cat) => {
                const isEvergreen = cat.id === 'evergreen';
                return (
                  <div
                    key={cat.id}
                    onClick={() => setSelectedCatId(cat.id)}
                    className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 group border ${
                      isEvergreen 
                        ? 'bg-gradient-to-br from-emerald-950/40 via-amber-950/40 to-rose-950/40 border-emerald-500/40 shadow-lg shadow-emerald-950/30 hover:scale-[1.02]' 
                        : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="mb-2">
                      <span className="text-3xl">{cat.icon}</span>
                    </div>
                    <h3 className={`text-xl font-bold font-[var(--font-devanagari)] mb-1 group-hover:text-amber-200 transition-colors ${
                      isEvergreen ? 'text-emerald-200 font-extrabold' : 'text-white'
                    }`}>
                      {cat.title} <span className="text-sm font-normal text-white/50">({cat.englishTitle})</span>
                    </h3>
                    <p className="text-xs text-amber-200/90 font-medium font-[var(--font-devanagari)] mb-1">
                      {cat.subtitle}
                    </p>
                    <p className="text-xs text-white/60 font-[var(--font-devanagari)] line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Selected Category Songs List */
            <div className="space-y-2">
              {categorySongs.map((song) => {
                const isCurrent = currentSong?.id === song.id;
                return (
                  <div
                    key={song.id}
                    onClick={() => {
                      onSelectSong(song);
                      onClose();
                    }}
                    className={`p-3.5 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                      isCurrent ? 'bg-rose-950/60 border border-rose-500/30' : 'hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5 overflow-hidden">
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-rose-950/40 flex items-center justify-center border border-white/10 shrink-0">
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

                    <button className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-rose-600 transition-colors shrink-0">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
