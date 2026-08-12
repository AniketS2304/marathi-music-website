import React, { useState } from 'react';
import { CATEGORIES } from '../data/categories';
import { getSongThumbnail } from '../utils/thumbnail';
import { Play, Pause, Music, Sparkles } from 'lucide-react';

export default function SongsSection({
  songs,
  currentSong,
  isPlaying,
  onSelectSong,
  selectedCategory: externalSelectedCategory,
  onSelectCategory
}) {
  const [internalSelectedCategory, setInternalSelectedCategory] = useState('evergreen');

  // Default to 'evergreen' if external is undefined or 'all'
  const activeCategory = (externalSelectedCategory && externalSelectedCategory !== 'all')
    ? externalSelectedCategory
    : (internalSelectedCategory !== 'all' ? internalSelectedCategory : 'evergreen');

  const setSelectedCategory = onSelectCategory || setInternalSelectedCategory;

  // Filter songs for active category
  const filteredSongs = songs.filter((s) => s.category === activeCategory);
  const activeCategoryObject = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  return (
    <section className="pt-28 pb-36 px-4 sm:px-8 max-w-7xl mx-auto min-h-screen animate-in fade-in duration-300">
      
      {/* Section Header */}
      <div className="mb-8 text-center sm:text-left">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-950/40 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          <span>संगीत दालन</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-[var(--font-devanagari)] tracking-tight">
          मराठी <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-amber-400 bg-clip-text text-transparent">गाणी व संगीत प्रकार</span>
        </h1>
        <p className="mt-2 text-sm sm:text-base text-white/70 max-w-2xl font-[var(--font-devanagari)] font-light">
          तुमच्या मूडनुसार आणि भावनेनुसार मराठी गाणी शोधा आणि मनसोक्त आनंद घ्या.
        </p>
      </div>

      {/* Category Filter Pills Bar (No song counts, no 'सर्व गाणी' filter) */}
      <div className="mb-8 flex items-center space-x-2 overflow-x-auto pb-3 no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 flex items-center space-x-2 font-[var(--font-devanagari)] ${
                isActive
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-lg shadow-rose-900/40 scale-105 border border-white/20'
                  : 'glass-pill text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Category Banner */}
      {activeCategoryObject && (
        <div className="mb-8 p-6 rounded-3xl bg-gradient-to-r from-rose-950/60 via-amber-950/40 to-black/60 border border-rose-500/30 backdrop-blur-md">
          <div className="flex items-center space-x-3 mb-1">
            <span className="text-4xl">{activeCategoryObject.icon}</span>
            <h2 className="text-2xl font-bold text-white font-[var(--font-devanagari)]">
              {activeCategoryObject.title} ({activeCategoryObject.englishTitle})
            </h2>
          </div>
          <p className="text-sm text-amber-200/90 font-[var(--font-devanagari)]">
            {activeCategoryObject.subtitle} • {activeCategoryObject.description}
          </p>
        </div>
      )}

      {/* Songs List / Grid */}
      <div>
        {filteredSongs.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white/5 border border-white/10">
            <Music className="w-12 h-12 mx-auto text-white/30 mb-3" />
            <p className="text-white/60 font-[var(--font-devanagari)]">
              या प्रकारात सध्या कोणतीही गाणी उपलब्ध नाहीत.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSongs.map((song) => {
              const isCurrent = currentSong?.id === song.id;
              const isTrackPlaying = isCurrent && isPlaying;
              const thumbUrl = getSongThumbnail(song);

              return (
                <div
                  key={song.id}
                  onClick={() => onSelectSong(song)}
                  className={`group relative p-3.5 rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 border ${
                    isCurrent
                      ? 'bg-rose-950/60 border-rose-500/50 shadow-lg shadow-rose-950/50'
                      : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Song Cover & Info */}
                  <div className="flex items-center space-x-3.5 overflow-hidden">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-rose-950/40 border border-white/10 shrink-0">
                      {thumbUrl ? (
                        <img
                          src={thumbUrl}
                          alt={song.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Music className="w-6 h-6 text-rose-300" />
                        </div>
                      )}
                      
                      {/* Play Overlay Icon on Cover */}
                      <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                        isTrackPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}>
                        {isTrackPlaying ? (
                          <div className="flex items-end space-x-0.5 h-4">
                            <span className="w-1 bg-rose-400 animate-bounce h-3 rounded-full" />
                            <span className="w-1 bg-amber-300 animate-bounce h-4 rounded-full delay-100" />
                            <span className="w-1 bg-rose-400 animate-bounce h-2 rounded-full delay-200" />
                          </div>
                        ) : (
                          <Play className="w-5 h-5 text-white fill-white" />
                        )}
                      </div>
                    </div>

                    {/* Text Details */}
                    <div className="text-left overflow-hidden">
                      <h3 className={`text-base font-bold truncate font-[var(--font-devanagari)] ${
                        isCurrent ? 'text-amber-200' : 'text-white group-hover:text-amber-100'
                      }`}>
                        {song.title}
                      </h3>
                      <p className="text-xs text-white/60 truncate font-[var(--font-devanagari)]">
                        {song.artist}
                      </p>
                      <p className="text-[11px] text-white/40 truncate font-[var(--font-devanagari)]">
                        {song.album}
                      </p>
                    </div>
                  </div>

                  {/* Play Action Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSong(song);
                    }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shrink-0 ${
                      isTrackPlaying
                        ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/50 scale-105'
                        : 'bg-white/10 text-white/80 hover:bg-rose-600 hover:text-white group-hover:scale-105'
                    }`}
                  >
                    {isTrackPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </section>
  );
}
