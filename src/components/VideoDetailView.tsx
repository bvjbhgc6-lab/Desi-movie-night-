import React, { useState } from 'react';
import { Play, CloudDownload, ArrowLeft, CheckCircle2, ExternalLink, Sparkles, Megaphone } from 'lucide-react';
import { VideoPost, SiteSettings } from '../types';

interface VideoDetailViewProps {
  post: VideoPost;
  settings?: SiteSettings;
  onBack: () => void;
}

export const VideoDetailView: React.FC<VideoDetailViewProps> = ({ post, settings, onBack }) => {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(post.realVideoIndex ?? 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [clickCount, setClickCount] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 3-Stage Sequential Ad Links
  const ad1 = settings?.adLink1 || post.adLink1 || 'https://www.google.com';
  const ad2 = settings?.adLink2 || post.adLink2 || 'https://www.bing.com';
  const ad3 = settings?.adLink3 || post.adLink3 || 'https://www.youtube.com';

  const thumbnailAd = settings?.thumbnailPlayAdLink || ad1;
  const popunderAd = settings?.popunderAdLink || ad1;
  const socialBarAd = settings?.socialBarAdLink || ad2;

  const getAdForCurrentClick = (clickIdx: number) => {
    if (clickIdx === 0) return ad1;
    if (clickIdx === 1) return ad2;
    return ad3;
  };

  const activeSource = post.videoSources[activeVideoIndex] || post.videoSources[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3800);
  };

  const handlePlayerBoxClick = () => {
    if (clickCount < 3) {
      // Use thumbnail ad or click index ad
      const currentAd = clickCount === 0 ? thumbnailAd : getAdForCurrentClick(clickCount);
      const nextCount = clickCount + 1;
      setClickCount(nextCount);
      window.open(currentAd, '_blank');
      
      if (nextCount === 1) {
        showToast(`📢 ১ম এড লিঙ্ক চালু হয়েছে! আরও ২ বার ক্লিক করুন (১/৩)`);
      } else if (nextCount === 2) {
        showToast(`📢 ২য় এড লিঙ্ক চালু হয়েছে! আরও ১ বার ক্লিক করুন (২/৩)`);
      } else {
        showToast(`🎉 ৩টি এড দেখা সম্পন্ন! এবার আবার প্লে চাপলে ভিডিও চলবে (৩/৩)`);
      }
    } else {
      setIsPlaying(true);
      showToast('▶️ আসল ভিডিও সফলভাবে চালিত হচ্ছে!');
    }
  };

  const handleSelectSource = (index: number) => {
    const isReal = index === (post.realVideoIndex ?? 0);

    if (!isReal) {
      // Non-real video button -> Always open Ad link
      const ad = getAdForCurrentClick(clickCount % 3);
      window.open(ad, '_blank');
      showToast(`📢 এডের পেজ চালু হচ্ছে... (আসল ভিডিওটি 'Video ${(post.realVideoIndex ?? 0) + 1}' এ আছে)`);
      return;
    }

    // Is Real Video button -> Require 3 sequential click redirects
    if (clickCount < 3) {
      const currentAd = getAdForCurrentClick(clickCount);
      const nextCount = clickCount + 1;
      setClickCount(nextCount);
      window.open(currentAd, '_blank');

      if (nextCount === 1) {
        showToast(`📢 ১ম এড লিংক চালু হয়েছে! (১/৩)`);
      } else if (nextCount === 2) {
        showToast(`📢 ২য় এড লিংক চালু হয়েছে! (২/৩)`);
      } else {
        showToast(`🎉 ৩টি এড সফল! এখন Video ${index + 1} চলবে!`);
      }
    } else {
      setActiveVideoIndex(index);
      setIsPlaying(true);
      showToast(`▶️ Video ${index + 1} প্লে হচ্ছে!`);
    }
  };

  const handleDownloadClick = () => {
    if (clickCount < 3) {
      const currentAd = getAdForCurrentClick(clickCount);
      const nextCount = clickCount + 1;
      setClickCount(nextCount);
      window.open(currentAd, '_blank');
      showToast(`📢 ডাউনলোড এড পেজ চালু হয়েছে (${nextCount}/৩)।`);
    } else {
      showToast('📥 আসল ভিডিও ডাউনলোড শুরু হচ্ছে...');
      window.open(post.downloadUrl || post.videoUrl, '_blank');
    }
  };

  const handleNativeBannerClick = () => {
    const targetLink = settings?.nativeBannerAdLink || ad1;
    window.open(targetLink, '_blank');
    showToast('📢 স্পন্সর সাইট চালু হচ্ছে...');
  };

  const handleSocialBarClick = () => {
    window.open(socialBarAd, '_blank');
    showToast('📢 নোটিফিকেশন স্পন্সর পেজ খুলছে...');
  };

  // Ensure 3 video buttons exist
  const threeSources = post.videoSources.slice(0, 3);
  if (threeSources.length < 3) {
    while (threeSources.length < 3) {
      const i = threeSources.length;
      threeSources.push({
        id: i + 1,
        label: `Video ${i + 1}`,
        url: i === (post.realVideoIndex ?? 0) ? post.videoUrl : ad1,
        isRealVideo: i === (post.realVideoIndex ?? 0),
        adUrl: ad1,
      });
    }
  }

  return (
    <div className="px-3.5 pt-3 pb-24 max-w-lg mx-auto animate-fadeIn relative">
      {/* Social Bar Ad (Notification Style) */}
      <div 
        onClick={handleSocialBarClick}
        className="mb-3 bg-gradient-to-r from-purple-900/90 to-indigo-900/90 border border-purple-500/40 rounded-xl p-2.5 flex items-center justify-between text-xs text-white cursor-pointer shadow-lg active:scale-[0.99] transition-transform"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-purple-600 rounded-lg animate-pulse">
            <Megaphone className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-extrabold text-[11px] text-amber-300">⚡ Social Bar Ad Alert</p>
            <p className="text-[10px] text-gray-200">এখানে ক্লিক করে বিশেষ অফার দেখুন!</p>
          </div>
        </div>
        <span className="text-[10px] bg-purple-500/80 text-white font-bold px-2 py-0.5 rounded-full">
          Sponsor
        </span>
      </div>

      {/* Back button */}
      <button
        onClick={onBack}
        className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-gray-300 hover:text-white bg-[#1a1b26] px-3.5 py-1.5 rounded-full border border-[#2b2c3a]"
      >
        <ArrowLeft className="w-4 h-4 text-[#ff0033]" />
        <span>ফিরে যান</span>
      </button>

      {/* Video Player / Thumbnail Container */}
      <div className="relative w-full aspect-[9/12] bg-black rounded-2xl overflow-hidden border border-[#282936] shadow-2xl mb-4 group">
        {isPlaying ? (
          <video
            src={activeSource.url}
            controls
            autoPlay
            className="w-full h-full object-cover"
            poster={post.thumbnail}
          />
        ) : (
          <div
            onClick={handlePlayerBoxClick}
            className="relative w-full h-full cursor-pointer"
          >
            <img
              src={post.thumbnail}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4">
              <div className="w-16 h-16 rounded-full bg-black/70 border-2 border-white flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform mb-2">
                <Play className="w-8 h-8 fill-white ml-1" />
              </div>
              <span className="text-[11px] bg-red-600/90 text-white font-extrabold px-3 py-1 rounded-full shadow-lg">
                ভিডিও প্লে করতে ক্লিক করুন
              </span>
            </div>

            {/* Bottom Status Info */}
            <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 text-xs text-white">
              <p className="font-bold truncate">{post.title}</p>
              <div className="flex items-center justify-between text-[11px] mt-1 text-emerald-400 font-bold">
                <span>আসল সার্ভার: Video {(post.realVideoIndex ?? 0) + 1}</span>
                <span className="text-amber-300 font-extrabold">
                  {clickCount >= 3 ? '✅ প্রস্তুত (প্লে হবে)' : `এড ক্লিক: ${clickCount}/৩`}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Red Big Download Video Button */}
      <button
        onClick={handleDownloadClick}
        className="w-full bg-gradient-to-r from-[#ff0033] to-[#dc2626] hover:from-[#e0002d] hover:to-[#b91c1c] text-white py-3.5 px-4 rounded-full font-extrabold text-base flex items-center justify-center gap-2.5 shadow-xl shadow-red-900/50 border border-red-400/40 transition-transform active:scale-[0.98] mb-4"
      >
        <CloudDownload className="w-5 h-5" />
        <span>Download Video</span>
      </button>

      {/* Exactly 3 Green Video Server Buttons (Video 1, Video 2, Video 3) without any badges */}
      <div className="space-y-2.5 mb-5">
        <p className="text-xs text-gray-400 font-bold px-1 mb-1 flex items-center justify-between">
          <span>সার্ভার অপশন (৩টি ভিডিও বাটন):</span>
          <span className="text-emerald-400 text-[11px]">৩টি ক্লিকে ৩টি এড রিডাইরেক্ট হবে</span>
        </p>

        {threeSources.map((source, index) => {
          const isActive = isPlaying && activeVideoIndex === index;

          return (
            <button
              key={index}
              onClick={() => handleSelectSource(index)}
              className={`w-full py-3.5 px-5 rounded-full font-bold text-sm flex items-center justify-start transition-all shadow-md active:scale-[0.98] ${
                isActive
                  ? 'bg-[#059669] text-white ring-2 ring-emerald-300 shadow-emerald-900/60'
                  : 'bg-[#10b981] hover:bg-[#059669] text-white shadow-emerald-900/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <Play className="w-4 h-4 fill-white shrink-0" />
                <span className="text-base font-extrabold">Video {index + 1}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 1. NATIVE BANNER AD (Placed directly below the 3 Video Server buttons) */}
      <div 
        onClick={handleNativeBannerClick}
        className="bg-[#13141f] rounded-2xl border border-amber-500/40 p-3.5 shadow-2xl cursor-pointer hover:border-amber-400 transition-all group"
      >
        <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold mb-2">
          <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            Native Banner Ad (Sponsor)
          </span>
          <span className="text-gray-400 flex items-center gap-0.5">
            Ad <ExternalLink className="w-3 h-3" />
          </span>
        </div>

        <div className="flex gap-3 items-center">
          <img
            src={settings?.nativeBannerAdImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'}
            alt="Native Banner Ad"
            className="w-20 h-20 object-cover rounded-xl border border-amber-500/30 shrink-0 group-hover:scale-105 transition-transform"
          />
          <div className="flex-1">
            <h4 className="text-xs font-extrabold text-white group-hover:text-amber-300 transition-colors line-clamp-2 mb-1">
              {settings?.nativeBannerAdTitle || '🔥 Premium HD Player Sponsor (Native Banner)'}
            </h4>
            <p className="text-[11px] text-gray-300 line-clamp-2 leading-tight">
              {settings?.nativeBannerAdDesc || 'এখানে ক্লিক করে স্পন্সর সাইটে ভিজিট করুন এবং সরাসরি হাই-স্পিড ভিডিও ব্রাউজিং উপভোগ করুন!'}
            </p>
            <span className="inline-block mt-2 text-[10px] bg-amber-500 text-black font-extrabold px-2.5 py-1 rounded-full shadow">
              Visit Sponsor Link
            </span>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-slate-900 text-emerald-300 px-5 py-3 rounded-full border border-emerald-500/50 text-xs font-bold shadow-2xl flex items-center gap-2.5 z-50 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

