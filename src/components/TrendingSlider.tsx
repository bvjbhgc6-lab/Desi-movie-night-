import React from 'react';
import { Flame, Play, Pin } from 'lucide-react';
import { VideoPost } from '../types';

interface TrendingSliderProps {
  posts: VideoPost[];
  onSelectPost: (post: VideoPost) => void;
}

export const TrendingSlider: React.FC<TrendingSliderProps> = ({ posts, onSelectPost }) => {
  // Pinned videos come first, then trending/new
  const trendingPosts = posts.filter((p) => p.isPinned || p.isTrending || p.isNew);

  if (trendingPosts.length === 0) return null;

  return (
    <div className="mb-4">
      {/* Heading & Section Pill matching Screenshot 1 */}
      <div className="px-3.5 mb-2">
        <h2 className="text-xl font-extrabold text-white tracking-wide mb-1.5 flex items-center gap-2">
          <span>Trending videos</span>
          <span className="text-xs bg-red-600/80 text-white font-bold px-2 py-0.5 rounded-full">
            {trendingPosts.length} পিনড
          </span>
        </h2>
        <div className="inline-flex items-center gap-2 bg-[#15161c] border-l-4 border-[#ff0033] border border-[#262732] px-3 py-1.5 rounded-md text-sm font-bold text-white shadow-sm">
          <Flame className="w-4 h-4 text-[#ff0033] fill-[#ff0033]" />
          <span>Trending Videos (উপরে পিন করা পোস্টসমূহ)</span>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div className="flex gap-3 overflow-x-auto px-3.5 pb-2 scrollbar-none snap-x">
        {trendingPosts.map((post) => (
          <div
            key={post.id}
            onClick={() => onSelectPost(post)}
            className="group relative min-w-[155px] w-[155px] h-[105px] rounded-xl overflow-hidden border border-[#2b2c3a] bg-[#14151b] shrink-0 cursor-pointer snap-start transition-transform active:scale-95 shadow-md"
          >
            <img
              src={post.thumbnail}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />

            {/* PINNED or NEW Badge */}
            {post.isPinned ? (
              <span className="absolute top-1.5 left-1.5 bg-amber-500 text-black text-[9px] font-black px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow">
                <Pin className="w-2.5 h-2.5 fill-black" />
                PINNED
              </span>
            ) : post.isNew ? (
              <span className="absolute top-1.5 left-1.5 bg-[#ff0033] text-white text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider shadow">
                NEW
              </span>
            ) : null}

            {/* Circular Play Button Overlay */}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <div className="w-9 h-9 rounded-full bg-black/60 border-2 border-white/90 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                <Play className="w-4 h-4 fill-white ml-0.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
