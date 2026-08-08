import React, { useState, useEffect } from 'react';
import { Menu, Search, Code2, Smartphone, Download, Sparkles, X, RefreshCw } from 'lucide-react';
import { SiteSettings } from '../types';

interface HeaderProps {
  settings: SiteSettings;
  activeTab: 'preview' | 'code' | 'customizer';
  setActiveTab: (tab: 'preview' | 'code' | 'customizer') => void;
  onOpenDrawer: () => void;
  onSearchToggle: () => void;
  selectedPostTitle?: string;
  onBackToHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  activeTab,
  setActiveTab,
  onOpenDrawer,
  onSearchToggle,
  selectedPostTitle,
  onBackToHome,
}) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format matching: Friday, August 7, 2026 at 10:42:39 PM
      const formatted = now.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }) + ' at ' + now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setCurrentTime(formatted);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0d] border-b border-[#1f1f26]">
      {/* Real-time Ticking Clock Top Bar matching screenshot 1 */}
      <div className="bg-black text-[#c084fc] text-xs sm:text-sm font-bold text-center py-1 px-3 border-b border-[#181820] tracking-wide shadow-inner select-none">
        {currentTime || 'Friday, August 7, 2026 at 10:42:39 PM'}
      </div>

      {/* Main Logo & Icons Header */}
      <div className="px-4 py-2.5 flex items-center justify-between bg-[#0e0f14]">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onBackToHome}>
          <div className="flex flex-col">
            <h1 className="text-xl font-extrabold tracking-tight text-white uppercase leading-none flex items-center gap-1.5">
              <span>VIRAL</span>
              <span className="text-[#ff0033]">VIDEOS</span>
            </h1>
            <div className="text-[#ff0033] text-[11px] font-black tracking-widest flex items-center gap-1 mt-0.5 uppercase">
              <span>🔥</span>
              <span>{settings.tagline}</span>
              <span>🔥</span>
            </div>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onSearchToggle}
            className="p-2 text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
            title="Search videos"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button
            onClick={onOpenDrawer}
            className="p-2 text-white hover:text-red-500 rounded-lg hover:bg-white/5 transition-colors"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mode Switcher Tabs (Preview vs Blogger XML Code vs Customizer) */}
      <div className="flex items-center justify-around bg-[#121319] border-t border-[#1e1e28] px-2 py-1.5 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'preview'
              ? 'bg-[#ff0033] text-white font-bold shadow-lg shadow-red-900/40'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>লাইভ প্রিভিউ</span>
        </button>

        <button
          onClick={() => setActiveTab('code')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'code'
              ? 'bg-[#10b981] text-white font-bold shadow-lg shadow-emerald-900/40'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>ব্লগার XML কোড</span>
        </button>

        <button
          onClick={() => setActiveTab('customizer')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
            activeTab === 'customizer'
              ? 'bg-purple-600 text-white font-bold shadow-lg shadow-purple-900/40'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>কাস্টমাইজ</span>
        </button>
      </div>

      {/* Selected post title breadcrumb when in detail view */}
      {selectedPostTitle && activeTab === 'preview' && (
        <div className="bg-[#181922] px-4 py-1.5 border-t border-[#252634] flex items-center justify-between text-xs text-gray-300">
          <div className="truncate max-w-[280px]">
            <span className="text-[#ff0033] font-bold me-1">পোস্ট:</span>
            <span>{selectedPostTitle}</span>
          </div>
          <button
            onClick={onBackToHome}
            className="text-xs text-[#10b981] hover:underline font-bold flex items-center gap-1"
          >
            <span>হোম পেজ</span>
          </button>
        </div>
      )}
    </header>
  );
};
