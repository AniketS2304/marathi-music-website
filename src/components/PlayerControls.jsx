import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from 'lucide-react';

export default function PlayerControls({
  isPlaying,
  onPlayPause,
  onPrevious,
  onNext,
  isShuffle,
  onToggleShuffle,
  isRepeat,
  onToggleRepeat
}) {
  return (
    <div className="flex items-center space-x-3 sm:space-x-4">
      {/* Shuffle Button */}
      <button
        onClick={onToggleShuffle}
        title="Shuffle"
        className={`p-2 rounded-full transition-colors hidden sm:block ${
          isShuffle ? 'text-rose-400 bg-white/10' : 'text-white/60 hover:text-white'
        }`}
      >
        <Shuffle className="w-4 h-4" />
      </button>

      {/* Previous Button */}
      <button
        onClick={onPrevious}
        title="मागील गाणं"
        className="p-2 text-white/80 hover:text-white transition-colors active:scale-95"
      >
        <SkipBack className="w-5 h-5 fill-current" />
      </button>

      {/* Main Play/Pause Button */}
      <button
        onClick={onPlayPause}
        title={isPlaying ? 'थांबा' : 'चालू करा'}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full btn-accent-glow flex items-center justify-center text-white cursor-pointer transition-transform active:scale-95 shadow-lg shadow-rose-950/60"
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 fill-white" />
        ) : (
          <Play className="w-5 h-5 fill-white ml-0.5" />
        )}
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        title="पुढील गाणं"
        className="p-2 text-white/80 hover:text-white transition-colors active:scale-95"
      >
        <SkipForward className="w-5 h-5 fill-current" />
      </button>

      {/* Repeat Button */}
      <button
        onClick={onToggleRepeat}
        title="Repeat"
        className={`p-2 rounded-full transition-colors hidden sm:block ${
          isRepeat ? 'text-rose-400 bg-white/10' : 'text-white/60 hover:text-white'
        }`}
      >
        <Repeat className="w-4 h-4" />
      </button>
    </div>
  );
}
