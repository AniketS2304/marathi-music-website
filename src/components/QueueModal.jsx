import React from 'react';
import { getSongThumbnail } from '../utils/thumbnail';
import { X, Play, Music, Volume2 } from 'lucide-react';

export default function QueueModal({ isOpen, onClose, songs, currentSong, isPlaying, onSelectSong }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-player rounded-3xl w-full max-w-md h-[80vh] flex flex-col overflow-hidden border border-white/15 shadow-2xl mr-2 sm:mr-6">
        
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="text-left">
            <h3 className="text-lg font-bold text-white font-[var(--font-devanagari)]">
              गाण्यांची यादी (Playlist)
            </h3>
            <p className="text-xs text-white/60 font-[var(--font-devanagari)]">
              {songs.length} गाणी रांगेत आहेत
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full glass-pill text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Songs List */}
        <div className="p-4 overflow-y-auto space-y-2 no-scrollbar flex-1">
          {songs.map((song) => {
            const isCurrent = currentSong?.id === song.id;
            return (
              <div
                key={song.id}
                onClick={() => {
                  onSelectSong(song);
                }}
                className={`p-3 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${
                  isCurrent 
                    ? 'bg-rose-950/70 border border-rose-500/40 shadow-inner' 
                    : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-rose-950/40 flex items-center justify-center border border-white/10 shrink-0">
                    {getSongThumbnail(song) ? (
                      <img
                        src={getSongThumbnail(song)}
                        alt={song.title}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                    ) : (
                      <Music className="w-4 h-4 text-rose-300" />
                    )}
                  </div>
                  <div className="text-left overflow-hidden">
                    <h4 className={`text-sm font-semibold truncate font-[var(--font-devanagari)] ${
                      isCurrent ? 'text-rose-300' : 'text-white'
                    }`}>
                      {song.title}
                    </h4>
                    <p className="text-xs text-white/60 truncate font-[var(--font-devanagari)]">
                      {song.artist}
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isCurrent && isPlaying ? (
                    <Volume2 className="w-4 h-4 text-rose-400 animate-pulse" />
                  ) : (
                    <button className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-rose-600 transition-colors">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
