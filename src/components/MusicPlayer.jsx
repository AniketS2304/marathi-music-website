import React from 'react';
import AlbumArt from './AlbumArt';
import PlayerControls from './PlayerControls';
import ProgressBar from './ProgressBar';
import VolumeControl from './VolumeControl';

export default function MusicPlayer({
  currentSong,
  isPlaying,
  currentTime,
  duration,
  volume,
  isLiked,
  isShuffle,
  isRepeat,
  onPlayPause,
  onPrevious,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleLike,
  onToggleShuffle,
  onToggleRepeat,
  onToggleQueue
}) {
  if (!currentSong) return null;

  return (
    <aside aria-label="संगीत प्लेअर" className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-5xl z-50 animate-in slide-in-from-bottom-6 duration-500">
      <div className="glass-player rounded-3xl p-3 sm:p-4 px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 border border-white/15 shadow-2xl">
        
        {/* Left: Album Art & Song Details */}
        <div className="flex items-center space-x-3.5 w-full md:w-auto min-w-[200px] justify-between md:justify-start">
          <div className="flex items-center space-x-3 overflow-hidden">
            <AlbumArt song={currentSong} isPlaying={isPlaying} />
            <div className="overflow-hidden text-left">
              <h3 className="text-sm sm:text-base font-semibold text-white truncate font-[var(--font-devanagari)]">
                {currentSong.title}
              </h3>
              <p className="text-xs text-white/60 truncate font-[var(--font-devanagari)]">
                {currentSong.artist}
              </p>
            </div>
          </div>

          {/* Mobile inline play button / like toggle */}
          <div className="flex items-center space-x-2 md:hidden">
            <VolumeControl
              volume={volume}
              onVolumeChange={onVolumeChange}
              isLiked={isLiked}
              onToggleLike={onToggleLike}
              onToggleQueue={onToggleQueue}
            />
          </div>
        </div>

        {/* Center: Controls & Scrubbing Bar */}
        <div className="flex flex-col items-center w-full md:w-auto space-y-1.5 flex-1 max-w-xl px-2">
          <PlayerControls
            isPlaying={isPlaying}
            onPlayPause={onPlayPause}
            onPrevious={onPrevious}
            onNext={onNext}
            isShuffle={isShuffle}
            onToggleShuffle={onToggleShuffle}
            isRepeat={isRepeat}
            onToggleRepeat={onToggleRepeat}
          />
          <ProgressBar
            currentTime={currentTime}
            duration={duration}
            onSeek={onSeek}
          />
        </div>

        {/* Right: Volume & Queue (Desktop) */}
        <div className="hidden md:flex items-center justify-end min-w-[180px]">
          <VolumeControl
            volume={volume}
            onVolumeChange={onVolumeChange}
            isLiked={isLiked}
            onToggleLike={onToggleLike}
            onToggleQueue={onToggleQueue}
          />
        </div>

      </div>
    </aside>
  );
}
