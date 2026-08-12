import React, { useState, useEffect, useCallback } from 'react';
import DynamicBackground from './components/DynamicBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MusicPlayer from './components/MusicPlayer';
import YouTubePlayer from './components/YouTubePlayer';
import SongsSection from './components/SongsSection';
import SearchModal from './components/SearchModal';
import CategoryModal from './components/CategoryModal';
import QueueModal from './components/QueueModal';
import { SONGS } from './data/songs';

export default function App() {
  const [songsList] = useState(SONGS);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(288);
  const [volume, setVolume] = useState(80);
  const [seekToTime, setSeekToTime] = useState(null);
  
  const [likedSongs, setLikedSongs] = useState(new Set([1]));
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  // Stable callbacks for YouTubePlayer (must not change reference on re-render)
  const handleTimeUpdate = useCallback((t) => setCurrentTime(t), []);
  const handleDurationChange = useCallback((d) => setDuration(d), []);

  // Modals & Navigation
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('evergreen');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isQueueOpen, setIsQueueOpen] = useState(false);

  const currentSong = songsList[currentSongIndex] || songsList[0];
  const isCurrentLiked = likedSongs.has(currentSong?.id);

  // Determine effective background category theme
  const bgCategory = activeTab === 'songs'
    ? selectedCategory
    : (isPlaying && currentSong?.category ? currentSong.category : 'home');

  // Play / Pause Toggle
  const handlePlayPause = () => {
    setIsPlaying(prev => !prev);
  };

  // Select a specific song
  const handleSelectSong = (song) => {
    const idx = songsList.findIndex(s => s.id === song.id);
    if (idx !== -1) {
      setCurrentSongIndex(idx);
      setIsPlaying(true);
      setCurrentTime(0);
    }
  };

  // Next Track
  const handleNext = () => {
    if (isShuffle) {
      const randomIdx = Math.floor(Math.random() * songsList.length);
      setCurrentSongIndex(randomIdx);
    } else {
      setCurrentSongIndex((prev) => (prev + 1) % songsList.length);
    }
    setIsPlaying(true);
    setCurrentTime(0);
  };

  // Previous Track
  const handlePrevious = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songsList.length) % songsList.length);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  // Seek
  const handleSeek = (newTime) => {
    setCurrentTime(newTime);
    setSeekToTime(newTime);
  };

  // Toggle Like
  const handleToggleLike = () => {
    setLikedSongs(prev => {
      const next = new Set(prev);
      if (next.has(currentSong.id)) {
        next.delete(currentSong.id);
      } else {
        next.add(currentSong.id);
      }
      return next;
    });
  };

  // When video ends
  const handleEnded = () => {
    if (isRepeat) {
      handleSeek(0);
      setIsPlaying(true);
    } else {
      handleNext();
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-[var(--font-devanagari)] overflow-x-hidden selection:bg-rose-900 selection:text-white">
      
      {/* Dynamic 4K Background System with Category Themes & Micro-Animations */}
      <DynamicBackground category={bgCategory} />

      {/* Hidden YouTube Engine */}
      <YouTubePlayer
        videoId={currentSong?.youtubeVideoId}
        isPlaying={isPlaying}
        volume={volume}
        seekToTime={seekToTime}
        onTimeUpdate={handleTimeUpdate}
        onDurationChange={handleDurationChange}
        onEnded={handleEnded}
      />

      {/* Top Transparent Minimal Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCategories={() => setIsCategoryOpen(true)}
      />

      {/* Main View Area */}
      <main className="relative z-10">
        {activeTab === 'home' && (
          <Hero
            onStartPlaying={() => {
              if (!isPlaying) setIsPlaying(true);
            }}
            currentSong={currentSong}
            isPlaying={isPlaying}
          />
        )}
        {activeTab === 'songs' && (
          <SongsSection
            songs={songsList}
            currentSong={currentSong}
            isPlaying={isPlaying}
            onSelectSong={handleSelectSong}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        )}
      </main>

      {/* Floating Bottom Glassmorphism Player */}
      <MusicPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isLiked={isCurrentLiked}
        isShuffle={isShuffle}
        isRepeat={isRepeat}
        onPlayPause={handlePlayPause}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onSeek={handleSeek}
        onVolumeChange={setVolume}
        onToggleLike={handleToggleLike}
        onToggleShuffle={() => setIsShuffle(!isShuffle)}
        onToggleRepeat={() => setIsRepeat(!isRepeat)}
        onToggleQueue={() => setIsQueueOpen(!isQueueOpen)}
      />

      {/* Modals & Overlays */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        songs={songsList}
        currentSong={currentSong}
        onSelectSong={handleSelectSong}
      />

      <CategoryModal
        isOpen={isCategoryOpen}
        onClose={() => setIsCategoryOpen(false)}
        songs={songsList}
        currentSong={currentSong}
        onSelectSong={handleSelectSong}
      />

      <QueueModal
        isOpen={isQueueOpen}
        onClose={() => setIsQueueOpen(false)}
        songs={songsList}
        currentSong={currentSong}
        isPlaying={isPlaying}
        onSelectSong={handleSelectSong}
      />

      {/* Subtle Bottom Footer Notice */}
      <footer className="fixed bottom-1 left-0 right-0 z-20 text-center pointer-events-none pb-1 hidden sm:block">
        <p className="text-[11px] text-white/35 font-light tracking-widest font-[var(--font-devanagari)]">
          © 2024 मराठी सूर • मनापासून, मराठीसाठी.
        </p>
      </footer>

    </div>
  );
}
