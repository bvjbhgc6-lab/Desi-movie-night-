import React from 'react';
import { X, Home, Flame, Code2, Download, ExternalLink, HelpCircle, MessageSquare } from 'lucide-react';
import { SiteSettings } from '../types';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SiteSettings;
  onSelectTab: (tab: 'preview' | 'code' | 'customizer') => void;
  onGoHome: () => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  settings,
  onSelectTab,
  onGoHome,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer content */}
      <div className="relative w-72 max-w-[80vw] bg-[#0e0f15] border-r border-[#222332] h-full p-5 flex flex-col justify-between z-10 shadow-2xl">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#222332] mb-6">
            <div className="flex flex-col">
              <span className="text-lg font-black text-white tracking-wider">
                VIRAL <span className="text-[#ff0033]">VIDEOS</span>
              </span>
              <span className="text-[10px] font-extrabold text-[#ff0033] tracking-widest uppercase">
                {settings.tagline}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-2 text-xs font-bold">
            <button
              onClick={() => {
                onGoHome();
                onClose();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Home className="w-4 h-4 text-[#ff0033]" />
              <span>হোম পেজ (Home)</span>
            </button>

            <button
              onClick={() => {
                onSelectTab('preview');
                onClose();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Flame className="w-4 h-4 text-[#ff0033]" />
              <span>ট্রেন্ডিং ভিডিও (Trending)</span>
            </button>

            <button
              onClick={() => {
                onSelectTab('code');
                onClose();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-emerald-400 hover:bg-emerald-500/10 transition-colors"
            >
              <Code2 className="w-4 h-4" />
              <span>ব্লগার XML কোড পান</span>
            </button>

            <button
              onClick={() => {
                onSelectTab('customizer');
                onClose();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-purple-400 hover:bg-purple-500/10 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>টেমপ্লেট কাস্টমাইজ করুন</span>
            </button>
          </nav>
        </div>

        {/* Telegram / Social link */}
        <div className="pt-4 border-t border-[#222332] text-xs">
          <a
            href={settings.telegramLink || 'https://t.me/viralvideos'}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-[#ff0033]/20 border border-[#ff0033]/40 text-white font-bold py-2.5 rounded-xl hover:bg-[#ff0033]/30 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#ff0033]" />
            <span>টেলিগ্রাম চ্যানেলে জয়েন করুন</span>
          </a>
          <p className="text-[10px] text-gray-500 text-center mt-3">
            Blogger Mobile Theme Engine v2.0
          </p>
        </div>
      </div>
    </div>
  );
};
