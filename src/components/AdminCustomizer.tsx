import React, { useState, useEffect } from 'react';
import { Sliders, Plus, Trash2, CheckCircle, Upload, Link, Sparkles, Image as ImageIcon, Pin, Megaphone, Video, Layers, Lock, Key, Mail, LogOut, ShieldCheck } from 'lucide-react';
import { SiteSettings, VideoPost, VideoSourceItem } from '../types';

interface AdminCustomizerProps {
  settings: SiteSettings;
  onUpdateSettings: (settings: SiteSettings) => void;
  posts: VideoPost[];
  onAddPost: (post: VideoPost) => void;
  onDeletePost: (id: string) => void;
  onTogglePinPost: (id: string) => void;
}

export const AdminCustomizer: React.FC<AdminCustomizerProps> = ({
  settings,
  onUpdateSettings,
  posts,
  onAddPost,
  onDeletePost,
  onTogglePinPost,
}) => {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [storedEmail, setStoredEmail] = useState<string>('');
  const [storedPass, setStoredPass] = useState<string>('');

  // Login / Register Form inputs
  const [inputEmail, setInputEmail] = useState<string>('');
  const [inputPass, setInputPass] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [showChangeCreds, setShowChangeCreds] = useState<boolean>(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem('desi_movie_admin_email') || '';
    const savedPass = localStorage.getItem('desi_movie_admin_pass') || '';
    setStoredEmail(savedEmail);
    setStoredPass(savedPass);

    // If session is already logged in
    const sessionAuth = sessionStorage.getItem('desi_movie_admin_logged') === 'true';
    if (sessionAuth && savedEmail && savedPass) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleRegisterAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputEmail.trim() || !inputPass.trim()) {
      setAuthError('দয়া করে জিমেইল ও পাসওয়ার্ড প্রদান করুন!');
      return;
    }
    localStorage.setItem('desi_movie_admin_email', inputEmail.trim());
    localStorage.setItem('desi_movie_admin_pass', inputPass.trim());
    sessionStorage.setItem('desi_movie_admin_logged', 'true');
    setStoredEmail(inputEmail.trim());
    setStoredPass(inputPass.trim());
    setIsAuthenticated(true);
    setShowChangeCreds(false);
    setAuthError('');
  };

  const handleLoginAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputEmail.trim() === storedEmail && inputPass.trim() === storedPass) {
      sessionStorage.setItem('desi_movie_admin_logged', 'true');
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('❌ ভুল জিমেইল বা পাসওয়ার্ড! সঠিক তথ্য প্রদান করুন।');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('desi_movie_admin_logged');
    setIsAuthenticated(false);
    setInputEmail('');
    setInputPass('');
  };

  const [activeSubTab, setActiveSubTab] = useState<'settings' | 'ads' | 'pinned' | 'upload' | 'list' | 'export'>('upload');
  const [formData, setFormData] = useState<SiteSettings>(settings);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  // Ad links state
  const [ad1, setAd1] = useState(settings.adLink1 || 'https://www.google.com');
  const [ad2, setAd2] = useState(settings.adLink2 || 'https://www.bing.com');
  const [ad3, setAd3] = useState(settings.adLink3 || 'https://www.youtube.com');
  const [thumbnailPlayAd, setThumbnailPlayAd] = useState(settings.thumbnailPlayAdLink || 'https://www.google.com');

  // Specific 3 Ad Networks (Native Banner, Popunder, Social Bar)
  const [nativeTitle, setNativeTitle] = useState(settings.nativeBannerAdTitle || '🔥 Premium HD Player Sponsor (Native Banner)');
  const [nativeDesc, setNativeDesc] = useState(settings.nativeBannerAdDesc || 'এখানে ক্লিক করে স্পন্সর সাইটে ভিজিট করুন!');
  const [nativeImage, setNativeImage] = useState(settings.nativeBannerAdImage || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop');
  const [nativeLink, setNativeLink] = useState(settings.nativeBannerAdLink || 'https://www.google.com');
  const [popunderLink, setPopunderLink] = useState(settings.popunderAdLink || 'https://www.google.com');
  const [socialBarLink, setSocialBarLink] = useState(settings.socialBarAdLink || 'https://www.youtube.com');

  // New post form state
  const [newTitle, setNewTitle] = useState('');
  const [newThumbnail, setNewThumbnail] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newDate, setNewDate] = useState('07.08.26');
  const [realVideoIndex, setRealVideoIndex] = useState<number>(0); // 0 = Video 1, 1 = Video 2, 2 = Video 3
  const [isPinnedNew, setIsPinnedNew] = useState<boolean>(true);

  const [uploadVideoName, setUploadVideoName] = useState<string>('');
  const [uploadImageName, setUploadImageName] = useState<string>('');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      ...formData,
      adLink1: ad1,
      adLink2: ad2,
      adLink3: ad3,
      thumbnailPlayAdLink: thumbnailPlayAd,
      nativeBannerAdTitle: nativeTitle,
      nativeBannerAdDesc: nativeDesc,
      nativeBannerAdImage: nativeImage,
      nativeBannerAdLink: nativeLink,
      popunderAdLink: popunderLink,
      socialBarAdLink: socialBarLink,
      defaultAdUrl: ad1,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleGalleryVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const videoBlobUrl = URL.createObjectURL(file);
      setNewVideoUrl(videoBlobUrl);
      setUploadVideoName(file.name);
    }
  };

  const handleGalleryImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageBlobUrl = URL.createObjectURL(file);
      setNewThumbnail(imageBlobUrl);
      setUploadImageName(file.name);
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const actualVideo = newVideoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';

    // Generate 3 video source buttons (Video 1, Video 2, Video 3)
    const videoSources: VideoSourceItem[] = Array.from({ length: 3 }, (_, i) => ({
      id: i + 1,
      label: `Video ${i + 1}`,
      url: i === realVideoIndex ? actualVideo : ad1,
      isRealVideo: i === realVideoIndex,
      adUrl: i === 0 ? ad1 : i === 1 ? ad2 : ad3,
    }));

    const created: VideoPost = {
      id: `post-${Date.now()}`,
      title: newTitle,
      thumbnail: newThumbnail || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
      videoUrl: actualVideo,
      date: newDate || '07.08.26',
      isNew: true,
      isTrending: true,
      isPinned: isPinnedNew,
      downloadUrl: actualVideo,
      adLink1: ad1,
      adLink2: ad2,
      adLink3: ad3,
      clickLimitBeforeVideo: 3,
      realVideoIndex: realVideoIndex,
      videoSources,
    };

    onAddPost(created);
    setNewTitle('');
    setNewThumbnail('');
    setNewVideoUrl('');
    setUploadVideoName('');
    setUploadImageName('');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  // ------------------- AUTHENTICATION SCREEN -------------------
  if (!isAuthenticated || showChangeCreds) {
    const isFirstSetup = !storedEmail || !storedPass;

    return (
      <div className="p-4 max-w-md mx-auto my-8 bg-[#12131a] border border-[#272836] rounded-2xl shadow-2xl animate-fadeIn text-gray-200">
        <div className="text-center mb-5">
          <div className="w-14 h-14 bg-red-600/20 border border-red-500/40 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Lock className="w-7 h-7 text-red-500" />
          </div>
          <h1 className="text-lg font-extrabold text-white">
            {isFirstSetup ? 'এডমিন প্যানেল সেটআপ করুন' : showChangeCreds ? 'লগইন তথ্য পরিবর্তন করুন' : 'এডমিন প্যানেল লগইন'}
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            {isFirstSetup
              ? 'আপনার যেকোনো একটি জিমেইল এবং পাসওয়ার্ড সেট করুন যা দিয়ে শুধুমাত্র আপনি সাইট কন্ট্রোল করবেন।'
              : 'এডমিন ড্যাশবোর্ডে প্রবেশ করতে আপনার সেট করা জিমেইল ও পাসওয়ার্ড লিখুন:'}
          </p>
        </div>

        {authError && (
          <div className="bg-red-950/80 border border-red-500/50 text-red-300 p-3 rounded-xl text-xs font-bold mb-4 text-center">
            {authError}
          </div>
        )}

        <form onSubmit={isFirstSetup || showChangeCreds ? handleRegisterAdmin : handleLoginAdmin} className="space-y-4 text-xs">
          <div>
            <label className="block text-gray-300 font-bold mb-1.5 flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-red-400" />
              <span>এডমিন জিমেইল (Admin Gmail)</span>
            </label>
            <input
              type="email"
              placeholder="যেমন: admin@gmail.com"
              value={inputEmail}
              onChange={(e) => setInputEmail(e.target.value)}
              className="w-full bg-[#0a0a0d] border border-[#2d2e3f] focus:border-red-500 rounded-xl px-3.5 py-2.5 text-white outline-none font-medium"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 font-bold mb-1.5 flex items-center gap-1.5">
              <Key className="w-4 h-4 text-amber-400" />
              <span>এডমিন পাসওয়ার্ড (Admin Password)</span>
            </label>
            <input
              type="password"
              placeholder="আপনার যেকোনো গোপন পাসওয়ার্ড"
              value={inputPass}
              onChange={(e) => setInputPass(e.target.value)}
              className="w-full bg-[#0a0a0d] border border-[#2d2e3f] focus:border-red-500 rounded-xl px-3.5 py-2.5 text-white outline-none font-medium"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-red-900/40 flex items-center justify-center gap-2 transition-all text-xs"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{isFirstSetup ? 'এডমিন সেটআপ সম্পন্ন করুন' : showChangeCreds ? 'নতুন পাসওয়ার্ড সেভ করুন' : 'এডমিন প্যানেলে লগইন করুন'}</span>
          </button>

          {showChangeCreds && (
            <button
              type="button"
              onClick={() => setShowChangeCreds(false)}
              className="w-full bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold py-2 rounded-xl text-xs transition-all"
            >
              বাতিল করুন
            </button>
          )}
        </form>
      </div>
    );
  }

  // ------------------- MAIN ADMIN DASHBOARD -------------------
  return (
    <div className="p-3.5 max-w-2xl mx-auto pb-24 text-gray-200 animate-fadeIn">
      {/* Top Header Badge */}
      <div className="bg-[#12131a] rounded-2xl border border-[#272836] p-4 mb-4 text-center relative">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>লগইন অ্যাকাউন্ট: {storedEmail}</span>
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setInputEmail(storedEmail);
                setInputPass(storedPass);
                setShowChangeCreds(true);
              }}
              className="text-[10px] text-gray-400 hover:text-amber-300 bg-[#1a1b26] px-2 py-1 rounded-lg border border-[#2d2e3f]"
            >
              পাসওয়ার্ড চেঞ্জ
            </button>
            <button
              onClick={handleLogout}
              className="text-[10px] text-red-400 hover:text-red-300 bg-red-950/50 px-2 py-1 rounded-lg border border-red-500/30 flex items-center gap-1 font-bold"
            >
              <LogOut className="w-3 h-3" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>

        <h1 className="text-lg font-extrabold text-white flex items-center justify-center gap-2 mt-2">
          <Sliders className="w-5 h-5 text-[#ff0033]" />
          <span>ওয়েবসাইট কন্ট্রোল সেন্টার (Admin Dashboard)</span>
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          এখানে প্রতিটি সিস্টেম আলাদাভাবে নিয়ন্ত্রণ ও সাজাতে পারবেন
        </p>
      </div>

      {/* Control System Tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mb-5 text-[11px] font-bold">
        <button
          onClick={() => setActiveSubTab('upload')}
          className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
            activeSubTab === 'upload'
              ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg'
              : 'bg-[#12131a] text-gray-400 border-[#222332] hover:text-white'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>ভিডিও আপলোড</span>
        </button>

        <button
          onClick={() => setActiveSubTab('ads')}
          className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
            activeSubTab === 'ads'
              ? 'bg-amber-600 text-white border-amber-400 shadow-lg'
              : 'bg-[#12131a] text-gray-400 border-[#222332] hover:text-white'
          }`}
        >
          <Link className="w-4 h-4" />
          <span>৩টি এড লিঙ্ক</span>
        </button>

        <button
          onClick={() => setActiveSubTab('pinned')}
          className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
            activeSubTab === 'pinned'
              ? 'bg-red-600 text-white border-red-400 shadow-lg'
              : 'bg-[#12131a] text-gray-400 border-[#222332] hover:text-white'
          }`}
        >
          <Pin className="w-4 h-4" />
          <span>পিনড ভিডিও</span>
        </button>

        <button
          onClick={() => setActiveSubTab('settings')}
          className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
            activeSubTab === 'settings'
              ? 'bg-blue-600 text-white border-blue-400 shadow-lg'
              : 'bg-[#12131a] text-gray-400 border-[#222332] hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>সাইট ইনফো</span>
        </button>

        <button
          onClick={() => setActiveSubTab('list')}
          className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
            activeSubTab === 'list'
              ? 'bg-purple-600 text-white border-purple-400 shadow-lg'
              : 'bg-[#12131a] text-gray-400 border-[#222332] hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>ভিডিও তালিকা</span>
        </button>

        <button
          onClick={() => setActiveSubTab('export')}
          className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
            activeSubTab === 'export'
              ? 'bg-cyan-600 text-white border-cyan-400 shadow-lg'
              : 'bg-[#12131a] text-gray-400 border-[#222332] hover:text-white'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Blogger TXT</span>
        </button>
      </div>

      {/* SYSTEM 1: Upload Video & Create Post */}
      {activeSubTab === 'upload' && (
        <div className="bg-[#12131a] rounded-2xl border border-emerald-500/30 p-5 shadow-xl">
          <h2 className="text-sm font-extrabold text-white mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-emerald-400" />
            <span>১. গ্যালারি থেকে নতুন ভিডিও আপলোড ও পোস্ট করুন</span>
          </h2>

          <form onSubmit={handleCreatePost} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-gray-400 mb-1 font-semibold">ভিডিও টাইটেল / ক্যাপশন</label>
              <input
                type="text"
                placeholder="যেমন: Desi Special Movie Clip 2026"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-[#0a0a0d] border border-[#292a3a] rounded-xl px-3 py-2.5 text-white focus:border-emerald-500 outline-none"
                required
              />
            </div>

            {/* Gallery Video Upload */}
            <div className="bg-[#0b0c10] p-3 rounded-xl border border-emerald-500/30">
              <label className="block text-emerald-400 mb-1.5 font-bold flex items-center gap-1.5">
                <Upload className="w-4 h-4 text-emerald-400" />
                <span>ফোন/গ্যালারি থেকে ডাইরেক্ট ভিডিও ফাইল আপলোড (Gallery Video)</span>
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={handleGalleryVideoUpload}
                className="w-full text-xs text-gray-300 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-600 file:text-white hover:file:bg-emerald-700 cursor-pointer"
              />
              {uploadVideoName ? (
                <p className="text-[11px] text-emerald-300 font-bold mt-1.5">
                  ✅ আপলোড সম্পন্ন: {uploadVideoName}
                </p>
              ) : (
                <input
                  type="text"
                  placeholder="অথবা অনলাইন ভিডিও MP4 লিঙ্ক দিন"
                  value={newVideoUrl}
                  onChange={(e) => setNewVideoUrl(e.target.value)}
                  className="w-full bg-[#121318] border border-[#272836] rounded-lg px-2.5 py-1.5 text-gray-200 mt-2 text-[11px] outline-none"
                />
              )}
            </div>

            {/* Gallery Image Upload */}
            <div className="bg-[#0b0c10] p-3 rounded-xl border border-[#272836]">
              <label className="block text-gray-300 mb-1.5 font-bold flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-gray-400" />
                <span>গ্যালারি থেকে ভিডিওর কভার ছবি (Thumbnail Image)</span>
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleGalleryImageUpload}
                className="w-full text-xs text-gray-300 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-slate-700 file:text-white hover:file:bg-slate-600 cursor-pointer"
              />
              {uploadImageName ? (
                <p className="text-[11px] text-emerald-300 font-bold mt-1.5">
                  ✅ ছবি আপলোড হয়েছে: {uploadImageName}
                </p>
              ) : (
                <input
                  type="text"
                  placeholder="অথবা কভার ছবির URL বসান"
                  value={newThumbnail}
                  onChange={(e) => setNewThumbnail(e.target.value)}
                  className="w-full bg-[#121318] border border-[#272836] rounded-lg px-2.5 py-1.5 text-gray-200 mt-2 text-[11px] outline-none"
                />
              )}
            </div>

            {/* Pick Real Video Button (Video 1, Video 2, Video 3) */}
            <div className="bg-[#181926] p-3 rounded-xl border border-amber-500/30">
              <label className="block text-amber-300 mb-1.5 font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>৩টি ভিডিও বাটনের মধ্যে কোনটিতে আসল ভিডিও থাকবে?</span>
              </label>
              <select
                value={realVideoIndex}
                onChange={(e) => setRealVideoIndex(Number(e.target.value))}
                className="w-full bg-[#0a0a0d] border border-amber-500/40 rounded-xl px-3 py-2 text-amber-200 font-bold outline-none"
              >
                <option value={0}>Video 1 (বাকি ২টি বাটনে এডের লিংক থাকবে)</option>
                <option value={1}>Video 2 (বাকি ২টি বাটনে এডের লিংক থাকবে)</option>
                <option value={2}>Video 3 (বাকি ২টি বাটনে এডের লিংক থাকবে)</option>
              </select>
            </div>

            {/* Pin to top option */}
            <label className="flex items-center gap-2 text-gray-300 cursor-pointer bg-[#0b0c10] p-2.5 rounded-xl border border-[#222332]">
              <input
                type="checkbox"
                checked={isPinnedNew}
                onChange={(e) => setIsPinnedNew(e.target.checked)}
                className="w-4 h-4 accent-red-600 rounded"
              />
              <span className="font-bold text-xs flex items-center gap-1 text-amber-300">
                <Pin className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ওয়েবসাইটের উপরে ট্রেন্ডিংয়ে পিন করে রাখুন (Pin to Top Slider)
              </span>
            </label>

            <button
              type="submit"
              className="w-full bg-[#10b981] hover:bg-[#059669] text-white px-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/40 transition-all"
            >
              {savedSuccess ? <CheckCircle className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4" />}
              <span>{savedSuccess ? 'পোস্ট প্রকাশিত হয়েছে!' : 'নতুন ভিডিও পোস্ট পাবলিশ করুন'}</span>
            </button>
          </form>
        </div>
      )}

      {/* SYSTEM 2: Ads & Monetization Control Center */}
      {activeSubTab === 'ads' && (
        <div className="bg-[#12131a] rounded-2xl border border-amber-500/30 p-5 shadow-xl space-y-5">
          <div>
            <h2 className="text-sm font-extrabold text-white mb-1 flex items-center gap-2">
              <Link className="w-5 h-5 text-amber-400" />
              <span>এড নেটওয়ার্ক মনিটাইজেশন কন্ট্রোল সেন্টার</span>
            </h2>
            <p className="text-xs text-gray-400">
              Native Banner, Popunder, Social Bar এবং প্লেয়ার থিম্বেল আইকন এর এড লিংক সেটিং করুন:
            </p>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
            {/* 1. Native Banner Ad Settings */}
            <div className="bg-[#0b0c10] p-3.5 rounded-xl border border-amber-500/40 space-y-2.5">
              <h3 className="font-bold text-amber-300 text-xs flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>১. Native Banner Ad (প্রত্যেক ভিডিও বাটনের নিচে প্রদর্শন হবে)</span>
              </h3>
              <div>
                <label className="block text-gray-400 mb-1">নেটিভ ব্যানার শিরোনাম (Title)</label>
                <input
                  type="text"
                  value={nativeTitle}
                  onChange={(e) => setNativeTitle(e.target.value)}
                  className="w-full bg-[#121318] border border-[#272836] rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-1">নেটিভ ব্যানার ডেসক্রিপশন (Description)</label>
                <input
                  type="text"
                  value={nativeDesc}
                  onChange={(e) => setNativeDesc(e.target.value)}
                  className="w-full bg-[#121318] border border-[#272836] rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-1">নেটিভ ব্যানার ছবি URL (Banner Image)</label>
                <input
                  type="text"
                  value={nativeImage}
                  onChange={(e) => setNativeImage(e.target.value)}
                  className="w-full bg-[#121318] border border-[#272836] rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-amber-400 mb-1 font-bold">নেটিভ ব্যানার এড লিঙ্ক (Target Ad URL)</label>
                <input
                  type="text"
                  value={nativeLink}
                  onChange={(e) => setNativeLink(e.target.value)}
                  className="w-full bg-[#0a0a0d] border border-amber-500/50 rounded-lg px-3 py-2 text-amber-300 font-bold outline-none"
                />
              </div>
            </div>

            {/* 2. Popunder & 3. Social Bar Ad Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-[#0b0c10] p-3.5 rounded-xl border border-purple-500/40">
                <h3 className="font-bold text-purple-300 text-xs mb-2">২. Popunder Ad URL</h3>
                <input
                  type="text"
                  value={popunderLink}
                  onChange={(e) => setPopunderLink(e.target.value)}
                  placeholder="Popunder target URL"
                  className="w-full bg-[#121318] border border-purple-500/40 rounded-lg px-3 py-2 text-purple-200 outline-none font-bold"
                />
              </div>

              <div className="bg-[#0b0c10] p-3.5 rounded-xl border border-indigo-500/40">
                <h3 className="font-bold text-indigo-300 text-xs mb-2">৩. Social Bar Ad URL</h3>
                <input
                  type="text"
                  value={socialBarLink}
                  onChange={(e) => setSocialBarLink(e.target.value)}
                  placeholder="Social Bar target URL"
                  className="w-full bg-[#121318] border border-indigo-500/40 rounded-lg px-3 py-2 text-indigo-200 outline-none font-bold"
                />
              </div>
            </div>

            {/* Thumbnail Play Button Ad Link */}
            <div className="bg-[#0b0c10] p-3.5 rounded-xl border border-red-500/40">
              <h3 className="font-bold text-red-300 text-xs mb-1">
                ▶ থাম্বনেল প্লে বাটন এড লিঙ্ক (Thumbnail Play Button Ad URL)
              </h3>
              <p className="text-[11px] text-gray-400 mb-2">
                ইউজার ভিডিওর থাম্বনেলের উপর প্লে বাটন আইকনে ক্লিক করলে এই এড লিঙ্ক খুলবে:
              </p>
              <input
                type="text"
                value={thumbnailPlayAd}
                onChange={(e) => setThumbnailPlayAd(e.target.value)}
                className="w-full bg-[#121318] border border-red-500/40 rounded-lg px-3 py-2 text-red-200 outline-none font-bold"
              />
            </div>

            {/* 3 Sequential Click Ads */}
            <div className="bg-[#0b0c10] p-3.5 rounded-xl border border-emerald-500/40 space-y-2.5">
              <h3 className="font-bold text-emerald-300 text-xs">
                ⚡ ৩টি পর পর ক্লিকে ৩টি ভিন্ন এড লিঙ্ক (1st, 2nd, 3rd Click Redirects)
              </h3>
              <div>
                <label className="block text-emerald-400 mb-1 font-semibold">১ম ক্লিক এড লিঙ্ক</label>
                <input
                  type="text"
                  value={ad1}
                  onChange={(e) => setAd1(e.target.value)}
                  className="w-full bg-[#0a0a0d] border border-[#272836] rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-emerald-400 mb-1 font-semibold">২য় ক্লিক এড লিঙ্ক</label>
                <input
                  type="text"
                  value={ad2}
                  onChange={(e) => setAd2(e.target.value)}
                  className="w-full bg-[#0a0a0d] border border-[#272836] rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-emerald-400 mb-1 font-semibold">৩য় ক্লিক এড লিঙ্ক</label>
                <input
                  type="text"
                  value={ad3}
                  onChange={(e) => setAd3(e.target.value)}
                  className="w-full bg-[#0a0a0d] border border-[#272836] rounded-lg px-3 py-2 text-white outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white px-5 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-900/40 transition-all"
            >
              {savedSuccess ? <CheckCircle className="w-4 h-4 text-white" /> : null}
              <span>{savedSuccess ? 'সকল এড সেটিংস সফলভাবে সেভ হয়েছে!' : 'সবকটি এড লিংক সেটিংস আপডেট করুন'}</span>
            </button>
          </form>
        </div>
      )}

      {/* SYSTEM 3: Pinned Video Manager */}
      {activeSubTab === 'pinned' && (
        <div className="bg-[#12131a] rounded-2xl border border-red-500/30 p-5 shadow-xl">
          <h2 className="text-sm font-extrabold text-white mb-2 flex items-center gap-2">
            <Pin className="w-5 h-5 text-[#ff0033]" />
            <span>৩. পিনড ভিডিও ম্যানেজার (Pin/Unpin Top Slider Videos)</span>
          </h2>
          <p className="text-xs text-gray-400 mb-4">
            যে ভিডিওগুলোতে পিন দেওয়া থাকবে সেগুলো ওয়েবসাইটের একদম উপরে স্লাইডারে দেখাবে:
          </p>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {posts.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between bg-[#0b0c10] p-3 rounded-xl border border-[#222332] text-xs"
              >
                <div className="flex items-center gap-3 truncate me-2">
                  <img src={p.thumbnail} alt="" className="w-12 h-10 object-cover rounded-lg shrink-0" />
                  <div className="truncate">
                    <p className="font-bold text-white truncate">{p.title}</p>
                    <p className="text-[10px] text-gray-400">
                      তারিখ: {p.date} • আসল ভিডিও: Video {(p.realVideoIndex ?? 0) + 1}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onTogglePinPost(p.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${
                    p.isPinned
                      ? 'bg-amber-500 text-black border border-amber-400 shadow'
                      : 'bg-[#181926] text-gray-400 hover:text-white border border-[#2b2c3a]'
                  }`}
                >
                  <Pin className="w-3.5 h-3.5 fill-current" />
                  <span>{p.isPinned ? 'পিনড আছে' : 'পিন করুন'}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SYSTEM 4: Site Info & Branding */}
      {activeSubTab === 'settings' && (
        <div className="bg-[#12131a] rounded-2xl border border-blue-500/30 p-5 shadow-xl">
          <h2 className="text-sm font-extrabold text-white mb-4 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-blue-400" />
            <span>৪. ওয়েবসাইট তথ্য ও নোটিশ সেটিং</span>
          </h2>

          <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
            <div>
              <label className="block text-gray-400 mb-1 font-semibold">ওয়েবসাইট টাইটেল (Site Title)</label>
              <input
                type="text"
                value={formData.siteTitle}
                onChange={(e) => setFormData({ ...formData, siteTitle: e.target.value })}
                className="w-full bg-[#0a0a0d] border border-[#292a3a] rounded-xl px-3 py-2.5 text-white font-bold outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-400 mb-1 font-semibold">ট্যাগলাইন (Tagline)</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full bg-[#0a0a0d] border border-[#292a3a] rounded-xl px-3 py-2.5 text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-400 mb-1 font-semibold">নোটিশ বার টেক্সট (Marquee)</label>
              <input
                type="text"
                value={formData.marqueeText}
                onChange={(e) => setFormData({ ...formData, marqueeText: e.target.value })}
                className="w-full bg-[#0a0a0d] border border-[#292a3a] rounded-xl px-3 py-2.5 text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-400 mb-1 font-semibold">টেলিগ্রাম চ্যানেল লিঙ্ক</label>
              <input
                type="text"
                value={formData.telegramLink || ''}
                onChange={(e) => setFormData({ ...formData, telegramLink: e.target.value })}
                className="w-full bg-[#0a0a0d] border border-[#292a3a] rounded-xl px-3 py-2.5 text-white outline-none"
              />
            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all"
            >
              {savedSuccess ? <CheckCircle className="w-4 h-4 text-white" /> : null}
              <span>{savedSuccess ? 'ইনফো সেভ হয়েছে!' : 'ইনফো আপডেট করুন'}</span>
            </button>
          </form>
        </div>
      )}

      {/* SYSTEM 5: Video List & Delete */}
      {activeSubTab === 'list' && (
        <div className="bg-[#12131a] rounded-2xl border border-purple-500/30 p-5 shadow-xl">
          <h2 className="text-sm font-extrabold text-white mb-3 flex items-center justify-between">
            <span>৫. সকল প্রকাশিত পোস্ট তালিকা ({posts.length})</span>
          </h2>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {posts.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between bg-[#0b0c10] p-2.5 rounded-xl border border-[#1f202b] text-xs"
              >
                <div className="flex items-center gap-2.5 truncate me-2">
                  <img src={p.thumbnail} alt="" className="w-10 h-10 object-cover rounded-lg shrink-0" />
                  <div className="truncate">
                    <p className="font-bold text-white truncate">{p.title}</p>
                    <p className="text-[10px] text-emerald-400">
                      আসল ভিডিও: Video {(p.realVideoIndex ?? 0) + 1} • {p.isPinned ? '📌 পিনড' : 'সাধারণ'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onDeletePost(p.id)}
                    className="text-gray-500 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SYSTEM 6: Blogger & GitHub Pages Code Downloads */}
      {activeSubTab === 'export' && (
        <div className="bg-[#12131a] rounded-2xl border border-cyan-500/30 p-5 shadow-xl space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-sm font-extrabold text-white">
              ৬. ওয়েবসাইট ডাউনলোড ও GitHub Pages এ পাবলিশ
            </h2>
          </div>
          <p className="text-xs text-gray-300 leading-relaxed">
            আপনার সুবিধা অনুযায়ী ব্লগার (Blogger) অথবা গিটহাব পেজেস (GitHub Pages) এ ১০০% ফ্রিতে ওয়েবসাইটটি রান করাতে পারবেন:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-2">
            {/* File 1: Live Website */}
            <div className="bg-[#0b0c10] border border-cyan-500/40 rounded-xl p-4 flex flex-col justify-between">
              <div>
                <span className="bg-cyan-950 text-cyan-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-cyan-500/30">
                  ১. লাইভ ওয়েবসাইট (Blogger)
                </span>
                <h3 className="font-extrabold text-white text-xs mt-2.5 mb-1">
                  1_Live_Website_Blogger_Theme.txt
                </h3>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  ব্লগারের <strong className="text-cyan-300">Theme ➔ Edit HTML</strong> এ পেস্ট করার জন্য থিম কোড।
                </p>
              </div>

              <a
                href="/1_Live_Website_Blogger_Theme.txt"
                download="1_Live_Website_Blogger_Theme.txt"
                target="_blank"
                rel="noreferrer"
                className="mt-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <Upload className="w-4 h-4 rotate-180" />
                <span>ফাইল ১ ডাউনলোড (.txt)</span>
              </a>
            </div>

            {/* File 2: Admin Panel */}
            <div className="bg-[#0b0c10] border border-emerald-500/40 rounded-xl p-4 flex flex-col justify-between">
              <div>
                <span className="bg-emerald-950 text-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">
                  ২. এডমিন প্যানেল (Blogger Page)
                </span>
                <h3 className="font-extrabold text-white text-xs mt-2.5 mb-1">
                  2_Admin_Panel_Blogger_Code.txt
                </h3>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  ব্লগারের আলাদা <strong className="text-emerald-300">Page</strong> এ রাখার জন্য এডমিন প্যানেল কোড।
                </p>
              </div>

              <a
                href="/2_Admin_Panel_Blogger_Code.txt"
                download="2_Admin_Panel_Blogger_Code.txt"
                target="_blank"
                rel="noreferrer"
                className="mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <Upload className="w-4 h-4 rotate-180" />
                <span>ফাইল ২ ডাউনলোড (.txt)</span>
              </a>
            </div>

            {/* File 3: GitHub Pages index.html */}
            <div className="bg-[#0b0c10] border border-purple-500/40 rounded-xl p-4 flex flex-col justify-between">
              <div>
                <span className="bg-purple-950 text-purple-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-purple-500/30">
                  ৩. GitHub Pages ওয়েবসাইট
                </span>
                <h3 className="font-extrabold text-white text-xs mt-2.5 mb-1">
                  index.html (Single File)
                </h3>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  গিটহাবে রিপোজিটরি খুলে এই <strong className="text-purple-300">index.html</strong> ফাইলটি আপলোড করে GitHub Pages রান করুন।
                </p>
              </div>

              <a
                href="/api/download-github-pages.html"
                download="index.html"
                target="_blank"
                rel="noreferrer"
                className="mt-4 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <Upload className="w-4 h-4 rotate-180" />
                <span>index.html ডাউনলোড</span>
              </a>
            </div>
          </div>

          {/* Video Max Size Info Box */}
          <div className="bg-[#0c0d14] border border-amber-500/30 rounded-xl p-4 mt-4 text-xs text-gray-300">
            <h4 className="font-bold text-amber-400 mb-1 flex items-center gap-1.5">
              💡 ভিডিওর সর্বোচ্চ সাইজ (Max MB Video Limit):
            </h4>
            <p className="leading-relaxed">
              এডমিন প্যানেলে ভিডিও প্রকাশ করার সময় আপনি যখন <strong className="text-white">MP4 ফাইল লিঙ্ক</strong> দিবেন, তখন <strong className="text-emerald-400 font-bold">কোনো লিমিট নেই (Unlimited MB)</strong>! আপনি ১ GB বা ২ GB এর ভিডিও লিংক দিয়েও চালাতে পারবেন। (GitHub Releases এ ২ GB পর্যন্ত ফাইল আপলোড করার ট্রিক ব্যবহার করতে পারেন!)
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
