import React, { useEffect, useRef, useState } from 'react';
import { Copy, Crown, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '../types';

interface MotionCardProps {
  item: ProjectItem;
  eagerVideo?: boolean;
  onSelect: (item: ProjectItem) => void;
  onCopyPrompt: (item: ProjectItem) => void;
}

/**
 * 1:1 复刻 motionsites.ai 作品卡片：
 * - 底层懒加载 WebP <img> 兜底 + 视口触发挂载 src 的 <video autoplay loop muted playsinline preload="metadata">
 * - .prompt-card-hover 悬停 -4px 上浮，无外框缩放
 * - 底栏左侧标题 + 浅灰分类，右侧 Copy 图标或 Crown 皇冠图标（若客户在后台填了外链则同步显示 ↗ 图标）
 */
export const MotionCard: React.FC<MotionCardProps> = ({
  item,
  eagerVideo = false,
  onSelect,
  onCopyPrompt,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(eagerVideo);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
    setVideoReady(false);
  }, [item.posterUrl, item.videoUrl]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0].isIntersecting);
      },
      { rootMargin: '320px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !item.videoUrl) return;
    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, item.videoUrl]);

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.buttonType === 'crown') {
      onSelect(item);
      return;
    }
    const textToCopy = item.promptText || item.summary || item.title;
    navigator.clipboard?.writeText(textToCopy).catch(() => {});
    onCopyPrompt(item);
  };

  return (
    <article
      ref={containerRef}
      onClick={() => onSelect(item)}
      className="prompt-card-hover group cursor-pointer select-none"
    >
      <div
        style={{ aspectRatio: item.aspectRatio || '1.778 / 1' }}
        className="relative mb-3 w-full overflow-hidden rounded-xl bg-[#16171a]"
      >
        {!imgLoaded && <div className="absolute inset-0 skeleton-shimmer" />}

        {item.posterUrl && (
          <img
            ref={imgRef}
            src={item.posterUrl}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onLoad={() => setImgLoaded(true)}
            className={`relative h-full w-full object-cover transition-opacity duration-300 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {item.videoUrl && inView && (
          <video
            ref={videoRef}
            src={item.videoUrl}
            poster={item.posterUrl || undefined}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      {/* 卡片底部标题栏 */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="min-w-0 flex-1 truncate">
          <span className="text-[14px] font-semibold text-[#f5f5f5]">{item.title}</span>
          <span className="ml-2 hidden text-[12px] font-normal text-[#8e8e93] sm:inline">
            {item.category}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Open live website"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#9a9aa1] transition-colors hover:bg-[#26262a] hover:text-[#f5f5f5]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}

          <button
            type="button"
            aria-label={item.buttonType === 'crown' ? 'Unlock prompt' : 'Copy prompt'}
            onClick={handleActionClick}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#9a9aa1] transition-colors hover:bg-[#26262a] hover:text-[#f5f5f5] cursor-pointer"
          >
            {item.buttonType === 'crown' ? (
              <Crown className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
