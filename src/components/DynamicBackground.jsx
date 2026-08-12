import React from 'react';

const CATEGORY_THEMES = {
  home: {
    bgGradient: 'from-[#0b030b] via-[#160613] to-[#040105]',
    orbColor1: 'bg-rose-600/20',
    orbColor2: 'bg-amber-500/15',
    radialGlow: 'from-amber-600/15 via-rose-950/20 to-transparent',
    particlesColor: 'bg-amber-300/40',
    accentBorder: 'border-rose-500/20'
  },
  love: {
    bgGradient: 'from-[#1a040b] via-[#2d0818] to-[#0a0105]',
    orbColor1: 'bg-rose-500/30',
    orbColor2: 'bg-pink-600/20',
    radialGlow: 'from-rose-500/25 via-pink-950/30 to-transparent',
    particlesColor: 'bg-rose-300/60',
    accentBorder: 'border-rose-500/30'
  },
  party: {
    bgGradient: 'from-[#0f041d] via-[#24083d] to-[#06010c]',
    orbColor1: 'bg-purple-600/30',
    orbColor2: 'bg-fuchsia-500/25',
    radialGlow: 'from-fuchsia-600/25 via-purple-950/30 to-transparent',
    particlesColor: 'bg-fuchsia-300/60',
    accentBorder: 'border-fuchsia-500/30'
  },
  energy: {
    bgGradient: 'from-[#1e0702] via-[#3d1104] to-[#0a0201]',
    orbColor1: 'bg-amber-500/30',
    orbColor2: 'bg-orange-600/25',
    radialGlow: 'from-orange-500/25 via-amber-950/30 to-transparent',
    particlesColor: 'bg-amber-300/70',
    accentBorder: 'border-amber-500/30'
  },
  evergreen: {
    bgGradient: 'from-[#02180d] via-[#052c18] to-[#010a04]',
    orbColor1: 'bg-emerald-500/25',
    orbColor2: 'bg-teal-600/20',
    radialGlow: 'from-emerald-500/25 via-teal-950/30 to-transparent',
    particlesColor: 'bg-emerald-300/50',
    accentBorder: 'border-emerald-500/30'
  },
  chill: {
    bgGradient: 'from-[#02131e] via-[#05253b] to-[#01080d]',
    orbColor1: 'bg-cyan-500/25',
    orbColor2: 'bg-blue-600/20',
    radialGlow: 'from-cyan-500/20 via-blue-950/30 to-transparent',
    particlesColor: 'bg-cyan-200/50',
    accentBorder: 'border-cyan-500/30'
  },
  sad: {
    bgGradient: 'from-[#070718] via-[#0e0f2c] to-[#020208]',
    orbColor1: 'bg-indigo-600/25',
    orbColor2: 'bg-slate-500/20',
    radialGlow: 'from-indigo-500/20 via-slate-950/30 to-transparent',
    particlesColor: 'bg-indigo-200/40',
    accentBorder: 'border-indigo-500/30'
  },
  attitude: {
    bgGradient: 'from-[#1c0404] via-[#360808] to-[#090101]',
    orbColor1: 'bg-red-600/30',
    orbColor2: 'bg-amber-600/20',
    radialGlow: 'from-red-600/30 via-rose-950/35 to-transparent',
    particlesColor: 'bg-amber-400/60',
    accentBorder: 'border-red-500/30'
  },
  silent: {
    bgGradient: 'from-[#0a0414] via-[#160a28] to-[#040108]',
    orbColor1: 'bg-violet-600/20',
    orbColor2: 'bg-purple-800/20',
    radialGlow: 'from-violet-500/20 via-purple-950/25 to-transparent',
    particlesColor: 'bg-purple-200/40',
    accentBorder: 'border-violet-500/30'
  }
};

export default function DynamicBackground({ category = 'home' }) {
  const theme = CATEGORY_THEMES[category] || CATEGORY_THEMES.home;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-1000">
      
      {/* 4K Base Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${theme.bgGradient} transition-all duration-1000`} />

      {/* Cinematic Background Image with Smooth Pan & Slow Zoom */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 mix-blend-overlay animate-slow-zoom scale-105 transition-all duration-1000"
        style={{ backgroundImage: `url('/images/background.png')` }}
      />

      {/* Dynamic Radial Color Glows */}
      <div className={`absolute inset-0 bg-radial ${theme.radialGlow} transition-all duration-1000`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      {/* Animated Glowing Bokeh Orbs (Category Specific) */}
      <div
        className={`absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[110px] ${theme.orbColor1} animate-orb-pulse transition-all duration-1000`}
      />
      <div
        className={`absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full blur-[130px] ${theme.orbColor2} animate-orb-pulse transition-all duration-1000 delay-1000`}
      />
      <div
        className={`absolute -bottom-32 left-1/4 w-96 h-96 rounded-full blur-[120px] ${theme.orbColor1} animate-orb-pulse transition-all duration-1000 delay-500`}
      />

      {/* Animated Floating Micro-Particles */}
      <div className="absolute inset-0 overflow-hidden opacity-70">
        <div
          className={`absolute top-[20%] left-[15%] w-2 h-2 rounded-full ${theme.particlesColor} blur-[1px] animate-float-slow`}
        />
        <div
          className={`absolute top-[45%] left-[75%] w-3 h-3 rounded-full ${theme.particlesColor} blur-[1px] animate-float-medium delay-300`}
        />
        <div
          className={`absolute top-[70%] left-[30%] w-1.5 h-1.5 rounded-full ${theme.particlesColor} blur-[0.5px] animate-float-slow delay-700`}
        />
        <div
          className={`absolute top-[85%] left-[80%] w-2.5 h-2.5 rounded-full ${theme.particlesColor} blur-[1px] animate-float-medium delay-500`}
        />
        <div
          className={`absolute top-[10%] left-[60%] w-2 h-2 rounded-full ${theme.particlesColor} blur-[0.5px] animate-shimmer delay-200`}
        />
        <div
          className={`absolute top-[60%] left-[10%] w-3 h-3 rounded-full ${theme.particlesColor} blur-[1px] animate-shimmer delay-1000`}
        />
      </div>

    </div>
  );
}
