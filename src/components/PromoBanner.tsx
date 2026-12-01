import React, { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface PromoBannerProps {
  onClose: () => void;
  onAction?: () => void;
}

/**
 * 1:1 复刻 motionsites.ai 底部常驻倒计时促销悬浮条
 */
export const PromoBanner: React.FC<PromoBannerProps> = ({ onClose, onAction }) => {
  const [secondsLeft, setSecondsLeft] = useState(20 * 3600 + 25 * 60 + 50);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 23 * 3600 + 59 * 60 + 59));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex h-10 items-center justify-between gap-3 overflow-hidden pl-2 pr-11 text-[14px] font-medium text-white sm:pl-4"
      style={{
        backgroundColor: 'rgb(5, 4, 14)',
        backgroundImage:
          'radial-gradient(34% 200% at 50% 150%, rgba(181, 123, 255, 0.5), transparent 70%), radial-gradient(70% 240% at 50% 170%, rgba(47, 91, 255, 0.55), transparent 75%)',
        boxShadow:
          'rgba(181, 123, 255, 0.45) 0px 1px 0px inset, rgba(0, 0, 0, 0.35) 0px -8px 24px',
      }}
    >
      {/* 左侧倒计时胶囊 */}
      <div
        role="timer"
        className="inline-flex h-[26px] shrink-0 items-center gap-2 rounded-lg bg-black/50 pl-1 pr-2.5 text-[13px] font-semibold shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
      >
        <span className="rounded-[5px] bg-[#9a5cf0] px-1.5 py-0.5 text-[11px] font-semibold">
          Offer ends in
        </span>
        <span className="whitespace-nowrap tabular-nums">
          {hrs}
          <small className="text-[11px] text-white/50">h </small>
          {mins}
          <small className="text-[11px] text-white/50">m </small>
          {secs}
          <small className="text-[11px] text-white/50">s</small>
        </span>
      </div>

      {/* 中间渐变徽标与文案 */}
      <button
        type="button"
        onClick={onAction}
        className="mx-auto flex min-w-0 items-center gap-2.5 truncate cursor-pointer"
      >
        <span
          className="shrink-0 rounded-md px-2 py-0.5 text-[13px] sm:text-[15px] font-bold uppercase leading-5 tracking-tight text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgb(217, 184, 255) -10%, rgb(181, 123, 255) 35%, rgb(47, 91, 255) 110%)',
          }}
        >
          Cyber Monday 50% off
        </span>
        <span className="hidden truncate text-[13px] text-white/90 sm:inline">
          Lifetime Access. Every Design • Every Background
        </span>
      </button>

      {/* 右侧 Get 50% OFF 按钮 */}
      <button
        type="button"
        onClick={onAction}
        className="hidden h-7 shrink-0 items-center gap-1 rounded-lg bg-white px-3 text-[13px] font-semibold text-[#111] transition hover:bg-white/90 md:inline-flex cursor-pointer"
      >
        <span>Get 50% OFF</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        aria-label="Close banner"
        onClick={onClose}
        className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-white/60 transition hover:bg-white/10 hover:text-white cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
