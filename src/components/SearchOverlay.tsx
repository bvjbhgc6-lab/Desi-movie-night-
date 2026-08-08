import React, { useState } from 'react';
import { Search, X, Play } from 'lucide-react';
import { VideoPost } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  posts: VideoPost[];
  onSelectPost: (post: VideoPost) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  posts,
  onSelectPost,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filtered = posts.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md p-4 flex flex-col">
      <div className="flex items-center gap-3 bg-[#13141c] border border-[#262738] rounded-2xl p-2.5 mb-4 shadow-xl">
        <Search className="w-5 h-5 text-gray-400 shrink-0 ml-1" />
        <input
          type="text"
          placeholder="খুঁজুন... (যেমন: Viral Video)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          className="w-full bg-transparent text-white text-sm outline-none placeholder:text-gray-500 font-medium"
        />
        <button
          onClick={onClose}
          className="p-1 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-gray-400 text-xs font-semibold">
            কোনো ভিডিও পাওয়া যায়নি!
          </div>
        ) : (
          filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                onSelectPost(p);
                onClose();
              }}
              className="flex items-center gap-3 bg-[#111218] p-2.5 rounded-xl border border-[#20212d] hover:border-[#ff0033]/50 cursor-pointer transition-colors"
            >
              <img src={p.thumbnail} alt="" className="w-14 h-14 object-cover rounded-lg shrink-0" />
              <div className="flex-1 truncate">
                <p className="text-xs font-bold text-white truncate">{p.title}</p>
                <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">তারিখ: {p.date}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#ff0033] flex items-center justify-center text-white shrink-0">
                <Play className="w-3.5 h-3.5 fill-white" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
