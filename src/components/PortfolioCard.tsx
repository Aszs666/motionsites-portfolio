import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import type { ProjectItem, ThemeTone } from '../types';
import { InteractiveTiltCard } from './InteractiveTiltCard';

interface PortfolioCardProps {
  item: ProjectItem;
  theme: ThemeTone;
  index?: number;
  eagerVideo?: boolean;
  onSelect: (item: ProjectItem) => void;
}

/**
 * 双皮肤高定动态项目卡片：
 * - 暗黑动效版（motion-dark）：1:1 motionsites.ai 纯净视频画框 + 单行底栏
 * - 浅色交互版（editorial-light）：3D 视差倾斜 + 光学玻璃镜面追光 + 双层磨砂画框 + 级联入场动画
 */
export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  item,
  theme,
  index = 0,
  eagerVideo = false,
  onSelect,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(eagerVideo);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const isLight = theme === 'editorial-light';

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
      (entries) => setInView(entries[0].isIntersecting),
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

  // 浅色交互版：3D 倾斜 + 鼠标镜面流光追随 + 双层光学画框
  if (isLight) {
    const primaryMetric = item.metrics?.[0];
    const indexStr = String(index + 1).padStart(2, '0');

    return (
      <div
        ref={containerRef}
        style={{ animationDelay: `${Math.min(index * 65, 320)}ms` }}
        className="card-stagger-enter"
      >
        <InteractiveTiltCard
          maxTilt={4.8}
          glareColor="rgba(37, 99, 235, 0.12)"
          onClick={() => onSelect(item)}
          className="light-double-bezel group flex cursor-pointer select-none flex-col rounded-[22px] p-2"
        >
          {/* 内层光学画框（悬停微距推进缩放） */}
          <div
            style={{ aspectRatio: item.aspectRatio || '1.778 / 1' }}
            className="relative w-full overflow-hidden rounded-[15px] bg-slate-100 ring-1 ring-slate-900/[0.07]"
          >
            {!imgLoaded && <div className="absolute inset-0 animate-pulse bg-slate-200/80" />}
            {item.posterUrl && (
              <img
                ref={imgRef}
                src={item.posterUrl}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                onLoad={() => setImgLoaded(true)}
                className={`relative h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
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
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {item.accessPassword && (
              <div className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm backdrop-blur-md">
                <Lock className="h-3.5 w-3.5" />
              </div>
            )}
          </div>

          {/* 瑞士精密结构化信息区 */}
          <div className="relative z-10 flex flex-1 flex-col justify-between px-3 pb-2.5 pt-3.5">
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                <span>
                  CASE {indexStr} · {item.category}
                </span>
                {item.year && <span className="tabular-nums">{item.year}</span>}
              </div>

              <h3 className="mt-1.5 text-[16.5px] font-bold leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-blue-700">
                {item.title}
              </h3>

              {(item.tagline || item.summary) && (
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
                  {item.tagline || item.summary}
                </p>
              )}
            </div>

            {/* 底部独立量化战绩与阅读指引条 */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-900/[0.06] pt-3">
              {primaryMetric ? (
                <div className="flex min-w-0 items-baseline gap-1.5 truncate">
                  <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[11.5px] font-extrabold tabular-nums text-white transition-colors group-hover:bg-blue-600">
                    {primaryMetric.value}
                  </span>
                  <span className="truncate text-[11.5px] font-medium text-slate-500">
                    {primaryMetric.label}
                  </span>
                </div>
              ) : (
                <span className="truncate text-[12px] font-medium text-slate-500">
                  {item.role ? item.role.split('（')[0] : '完整项目复盘'}
                </span>
              )}

              <span className="ml-2 inline-flex shrink-0 items-center gap-0.5 text-[12px] font-semibold text-slate-900 transition-all group-hover:translate-x-0.5 group-hover:text-blue-600">
                <span>拆解</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </InteractiveTiltCard>
      </div>
    );
  }

  // 暗黑动效版（100% 保持 motionsites.ai 画面纯净度与单行紧凑底栏）
  const metricBadge = item.metrics?.[0]?.value;

  return (
    <div ref={containerRef}>
      <article
        onClick={() => onSelect(item)}
        className="prompt-card-hover group cursor-pointer select-none"
      >
        <div
          style={{ aspectRatio: item.aspectRatio || '1.778 / 1' }}
          className="relative mb-2.5 w-full overflow-hidden rounded-xl bg-[#16171a]"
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

          {item.accessPassword && (
            <div className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-amber-300 backdrop-blur-md">
              <Lock className="h-3.5 w-3.5" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 px-0.5">
          <div className="min-w-0 flex-1 truncate">
            <span className="text-[14px] font-semibold text-[#f5f5f5]">{item.title}</span>
            <span className="ml-2 hidden text-[12px] font-normal text-[#8e8e93] sm:inline">
              {metricBadge ? `${item.category} · ${metricBadge}` : item.category}
            </span>
          </div>

          {item.liveUrl ? (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="新标签页打开线上成品"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#9a9aa1] transition-colors hover:bg-[#26262a] hover:text-[#f5f5f5]"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#787880] transition-colors group-hover:bg-[#26262a] group-hover:text-[#f5f5f5]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </article>
    </div>
  );
};
