import React from 'react';
import { Music } from 'lucide-react';
import { getSongThumbnail } from '../utils/thumbnail';

export default function AlbumArt({ song, isPlaying }) {
  const thumbUrl = getSongThumbnail(song, 'hqdefault');

  return (
    <div className="relative group shrink-0">
      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden shadow-md border border-white/10 bg-rose-950/50 flex items-center justify-center transition-transform duration-300 ${
        isPlaying ? 'ring-2 ring-rose-500/50 shadow-rose-900/30' : ''
      }`}>
        {thumbUrl ? (
          <img
            src={thumbUrl}
            alt={song?.title || 'Album Art'}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              // Fallback to mqdefault if hqdefault fails
              const fallback = getSongThumbnail(song, 'mqdefault');
              if (e.target.src !== fallback) {
                e.target.src = fallback;
              } else {
                e.target.style.display = 'none';
              }
            }}
          />
        ) : (
          <Music className="w-6 h-6 text-rose-300" />
        )}
      </div>
    </div>
  );
}
