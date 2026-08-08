import React from 'react';
import { Play, Calendar } from 'lucide-react';
import { VideoPost } from '../types';

interface VideoGridProps {
  posts: VideoPost[];
  onSelectPost: (post: VideoPost) => void;
}

export const VideoGrid: React.FC<VideoGridProps> = ({ posts, onSelectPost }) => {
  if (posts.length === 0) {
    return (
      <div className="px-3.5 pb-20 py-10 text-center">
        <div className="bg-[#12131a] border border-[#272836] rounded-2xl p-8 max-w-md mx-auto shadow-xl">
          <div className="w-16 h-16 bg-red-600/10 border border-red-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Play className="w-8 h-8 text-[#ff0033] ml-1" />
          </div>
          <h3 className="text-base font-extrabold text-white mb-2">
            এখনো কোনো ভিডিও পোস্ট করা হয়নি
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            এডমিন প্যানেলে লগইন করে গ্যালারি বা অনলাইন লিংক থেকে নতুন ভিডিও পোস্ট পাবলিশ করুন।
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-3.5 pb-20">
      <div className="grid grid-cols-2 gap-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="group bg-[#121319] rounded-2xl overflow-hidden border border-[#232430] flex flex-col shadow-lg transition-transform active:scale-[0.98]"
          >
            {/* Portrait Cover Thumbnail */}
            <div
              onClick={() => onSelectPost(post)}
              className="relative w-full aspect-[9/12] bg-[#1a1b24] overflow-hidden cursor-pointer"
            >
              <img
                src={post.thumbnail}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-black/60 border-2 border-white flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </div>
              </div>

              {/* Corner icons matching screenshot */}
              <div className="absolute top-2 left-2 flex flex-col gap-1 opacity-80">
                <div className="w-2.5 h-2.5 rounded-full border border-white bg-black/50" />
                <div className="w-2.5 h-2.5 rounded-full border border-white bg-black/50" />
              </div>
            </div>

            {/* Bottom Card Footer with Date & Red Watch Button */}
            <div className="p-2.5 bg-[#0e0f14] flex flex-col gap-2">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-[#10b981] flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>Date</span>
                </span>
                <span className="text-gray-200 font-mono">{post.date}</span>
              </div>

              <button
                onClick={() => onSelectPost(post)}
                className="w-full bg-[#ff0033] hover:bg-[#e0002d] text-white py-2 px-2 rounded-full font-extrabold text-[11px] flex items-center justify-center gap-1.5 shadow-md shadow-red-900/40 border border-red-500/30 transition-all"
              >
                <Play className="w-3 h-3 fill-white" />
                <span>DOWNLOAD / WATCH</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
