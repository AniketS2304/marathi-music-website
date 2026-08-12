import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenSearch, onOpenCategories }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'होम' },
    { id: 'songs', label: 'गाणी' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black/80 via-black/40 to-transparent backdrop-blur-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Left: Branding & Logo */}
        <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-700 via-rose-900 to-amber-950 flex items-center justify-center border border-white/20 shadow-lg shadow-rose-950/40 group-hover:scale-105 transition-transform duration-300">
            <span className="text-white font-extrabold text-xl font-[var(--font-devanagari)]">म</span>
          </div>
          <span className="text-xl sm:text-2xl font-bold tracking-tight text-white/95 font-[var(--font-devanagari)] group-hover:text-amber-200 transition-colors">
            मराठी सूर
          </span>
        </div>

        {/* Center Navigation Menu (Desktop) */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-base font-medium transition-colors duration-200 ${
                  isActive ? 'text-white font-semibold' : 'text-white/70 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.8)] animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Search & Profile */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenSearch}
            aria-label="शोध"
            className="w-10 h-10 rounded-full glass-pill flex items-center justify-center text-white/80 hover:text-white transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full glass-pill flex items-center justify-center text-white/80"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-player border-t border-white/10 px-6 py-4 flex flex-col space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-left text-lg py-2 ${
                activeTab === item.id ? 'text-amber-300 font-bold' : 'text-white/80'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
