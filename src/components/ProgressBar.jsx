import React from 'react';

export default function ProgressBar({ currentTime, duration, onSeek }) {
  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === null) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex items-center space-x-3 w-full max-w-md">
      <span className="text-xs font-mono text-white/60 min-w-[36px] text-right">
        {formatTime(currentTime)}
      </span>

      <div className="relative flex-1 flex items-center group cursor-pointer">
        <input
          type="range"
          min="0"
          max={duration || 100}
          value={currentTime || 0}
          onChange={(e) => onSeek(parseFloat(e.target.value))}
          className="absolute w-full h-1.5 opacity-0 cursor-pointer z-10"
        />
        {/* Track background */}
        <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden group-hover:h-1.5 transition-all">
          {/* Fill progress */}
          <div
            className="h-full bg-gradient-to-r from-rose-600 to-amber-500 rounded-full relative"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Knob Handle */}
        <div
          className="absolute w-3 h-3 bg-white rounded-full shadow-md -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          style={{ left: `${progressPercent}%` }}
        />
      </div>

      <span className="text-xs font-mono text-white/60 min-w-[36px]">
        {formatTime(duration)}
      </span>
    </div>
  );
}
