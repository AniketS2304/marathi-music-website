import React, { useState } from 'react';
import { Volume2, VolumeX, Volume1, ListMusic, Heart } from 'lucide-react';

export default function VolumeControl({ volume, onVolumeChange, onToggleQueue, isLiked, onToggleLike }) {
  const [prevVolume, setPrevVolume] = useState(80);

  const toggleMute = () => {
    if (volume > 0) {
      setPrevVolume(volume);
      onVolumeChange(0);
    } else {
      onVolumeChange(prevVolume || 80);
    }
  };

  const renderVolumeIcon = () => {
    if (volume === 0) return <VolumeX className="w-4 h-4 text-rose-400" />;
    if (volume < 50) return <Volume1 className="w-4 h-4 text-white/80" />;
    return <Volume2 className="w-4 h-4 text-white/80" />;
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Like / Favorite Button */}
      {onToggleLike && (
        <button
          onClick={onToggleLike}
          title={isLiked ? "आवडत्या गाण्यातून काढा" : "आवडत्या गाण्यात जोडा"}
          className={`p-2 rounded-full transition-all ${
            isLiked ? 'text-rose-500 scale-110' : 'text-white/60 hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500' : ''}`} />
        </button>
      )}

      {/* Mute/Volume Icon */}
      <button
        onClick={toggleMute}
        title="आवाज"
        className="p-1.5 text-white/70 hover:text-white transition-colors"
      >
        {renderVolumeIcon()}
      </button>

      {/* Volume Range Slider */}
      <div className="w-20 hidden md:flex items-center group cursor-pointer">
        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="w-full h-1 bg-white/20 rounded-full cursor-pointer accent-rose-500"
        />
      </div>

      {/* Queue Drawer Button */}
      {onToggleQueue && (
        <button
          onClick={onToggleQueue}
          title="प्लेलिस्ट / यादी"
          className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors ml-1"
        >
          <ListMusic className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
