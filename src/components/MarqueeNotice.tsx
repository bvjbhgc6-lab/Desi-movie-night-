import React from 'react';
import { Megaphone } from 'lucide-react';

interface MarqueeNoticeProps {
  text: string;
}

export const MarqueeNotice: React.FC<MarqueeNoticeProps> = ({ text }) => {
  return (
    <div className="mx-3.5 my-3 relative overflow-hidden rounded-xl border-2 border-[#ff0033] bg-[#ff0033]/10 px-3 py-2 shadow-[0_0_12px_rgba(255,0,51,0.25)]">
      <div className="flex items-center gap-2">
        <Megaphone className="w-4 h-4 text-[#ff0033] shrink-0 animate-pulse" />
        <div className="overflow-hidden w-full relative">
          <p className="whitespace-nowrap font-bold text-sm text-white animate-marquee tracking-wide">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};
