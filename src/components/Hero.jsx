import React from 'react';
import { Play } from 'lucide-react';

export default function Hero({ onStartPlaying, currentSong, isPlaying }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-20 pb-36 max-w-7xl mx-auto z-10 select-none">
      <div className="max-w-2xl text-left space-y-6 animate-in fade-in slide-in-from-left-4 duration-700">
        
        {/* Subtle accent badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-950/40 border border-rose-500/20 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
          <span className="text-xs tracking-wider uppercase text-rose-300 font-medium font-sans">
            मराठी संगीत दालन
          </span>
        </div>

        {/* Marathi Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.15] font-[var(--font-devanagari)]">
          मराठी गाणी, <br />
          <span className="bg-gradient-to-r from-white via-rose-100 to-amber-200 bg-clip-text text-transparent">
            तुमच्या भावना.
          </span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="text-lg sm:text-xl text-white/80 font-light leading-relaxed max-w-lg font-[var(--font-devanagari)]">
          मनाला भिडणारी मराठी गाणी, प्रत्येक क्षणासाठी.
        </p>



      </div>
    </section>
  );
}
