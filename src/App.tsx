import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { Header } from './components/Header';
import { MarqueeNotice } from './components/MarqueeNotice';
import { TrendingSlider } from './components/TrendingSlider';
import { VideoGrid } from './components/VideoGrid';
import { VideoDetailView } from './components/VideoDetailView';
import { XmlGeneratorModal } from './components/XmlGeneratorModal';
import { AdminCustomizer } from './components/AdminCustomizer';
import { NavigationDrawer } from './components/NavigationDrawer';
import { SearchOverlay } from './components/SearchOverlay';

import { initialSiteSettings, sampleVideoPosts } from './data/sampleData';
import { SiteSettings, VideoPost } from './types';

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [posts, setPosts] = useState<VideoPost[]>(sampleVideoPosts);
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'customizer'>('preview');
  const [selectedPost, setSelectedPost] = useState<VideoPost | null>(null);

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  const handleSelectPost = (post: VideoPost) => {
    setSelectedPost(post);
    setActiveTab('preview');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setSelectedPost(null);
  };

  const handleAddPost = (newPost: VideoPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleDeletePost = (id: string) => {
    setPosts(posts.filter((p) => p.id !== id));
    if (selectedPost?.id === id) {
      setSelectedPost(null);
    }
  };

  const handleTogglePinPost = (id: string) => {
    setPosts(
      posts.map((p) => (p.id === id ? { ...p, isPinned: !p.isPinned, isTrending: true } : p))
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0d] text-white flex flex-col font-sans select-none antialiased">
      {/* Top Header */}
      <Header
        settings={settings}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
        }}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onSearchToggle={() => setIsSearchOpen(true)}
        selectedPostTitle={selectedPost?.title}
        onBackToHome={handleBackToHome}
      />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-2xl mx-auto">
        {activeTab === 'preview' && (
          <>
            {!selectedPost ? (
              /* Homepage Layout matching Screenshot 1 */
              <div className="animate-fadeIn">
                <MarqueeNotice text={settings.marqueeText} />
                <TrendingSlider posts={posts} onSelectPost={handleSelectPost} />
                <VideoGrid posts={posts} onSelectPost={handleSelectPost} />
              </div>
            ) : (
              /* Detail Post View matching Screenshot 2 */
              <div className="animate-fadeIn">
                <VideoDetailView
                  post={selectedPost}
                  settings={settings}
                  onBack={handleBackToHome}
                />
              </div>
            )}
          </>
        )}

        {/* XML Code Tab */}
        {activeTab === 'code' && (
          <div className="animate-fadeIn">
            <XmlGeneratorModal settings={settings} />
          </div>
        )}

        {/* Admin Customizer Tab */}
        {activeTab === 'customizer' && (
          <div className="animate-fadeIn">
            <AdminCustomizer
              settings={settings}
              onUpdateSettings={setSettings}
              posts={posts}
              onAddPost={handleAddPost}
              onDeletePost={handleDeletePost}
              onTogglePinPost={handleTogglePinPost}
            />
          </div>
        )}
      </main>

      {/* Floating Action Button (FAB) matching Screenshot 1 & 2 */}
      <button
        onClick={() => {
          if (activeTab !== 'code') {
            setActiveTab('code');
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
        className="fixed bottom-5 right-5 w-12 h-12 rounded-full bg-[#ff0033] hover:bg-[#e0002d] text-white flex items-center justify-center shadow-2xl shadow-red-900/80 border border-red-400/30 z-40 transition-transform active:scale-90"
        title="Blogger XML কোড ডাউনলোড করুন"
        aria-label="Download Blogger Template"
      >
        <Download className="w-5 h-5 text-white animate-bounce" />
      </button>

      {/* Navigation Drawer */}
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        settings={settings}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'preview') setSelectedPost(null);
        }}
        onGoHome={() => {
          setActiveTab('preview');
          setSelectedPost(null);
        }}
      />

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        posts={posts}
        onSelectPost={handleSelectPost}
      />
    </div>
  );
}
