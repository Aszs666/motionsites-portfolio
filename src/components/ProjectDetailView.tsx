import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ExternalLink,
  Heart,
  Lock,
} from 'lucide-react';
import type { ClientProfile, ProjectItem } from '../types';
import { MasonryGrid } from './MasonryGrid';

interface ProjectDetailViewProps {
  project: ProjectItem;
  profile: ClientProfile;
  relatedProjects: ProjectItem[];
  onBack: () => void;
  onSelectProject: (item: ProjectItem) => void;
  onCopyPrompt: (item: ProjectItem) => void;
}

/**
 * 1:1 复刻 motionsites.ai 详情页视图（?prompt=<slug>）：
 * - 外框 bg-[#121212] border-[#303030] rounded-[24px]
 * - 左侧高清循环 <video>（左上角 40x40 圆形返回按钮，右上角悬停浮现 Like 点赞胶囊）
 * - 右侧标题、分类、主分割冰白胶囊按钮（Copy Prompt / 🔒 Go Unlimited + 下拉箭头）、Unlock MCP、Remix with AI、Sponsored 入口
 * - 若后台为客户配置了 liveUrl 或详情多图/简介，也无缝展示
 */
export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  relatedProjects,
  onBack,
  onSelectProject,
  onCopyPrompt,
}) => {
  const [liked, setLiked] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(-1);

  useEffect(() => {
    setLiked(false);
    setActiveGalleryIdx(-1);
  }, [project.id]);

  const likeCount = (project.likes || 128) + (liked ? 1 : 0);
  const isPremium = project.buttonType === 'crown';
  const extraImages = project.galleryUrls || [];

  const handlePrimaryAction = () => {
    if (project.liveUrl) {
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    const text = project.promptText || project.summary || project.title;
    navigator.clipboard?.writeText(text).catch(() => {});
    onCopyPrompt(project);
  };

  return (
    <section className="pb-20 pt-2">
      {/* 详情主容器 */}
      <div className="mb-8 flex flex-col overflow-hidden rounded-[24px] border border-[#303030] bg-[#121212] md:flex-row md:items-start p-3 sm:p-4 gap-5">
        {/* 左侧视频 / 图片舞台 */}
        <div className="w-full md:flex-1 min-w-0">
          <div className="group/media relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-[#09090b]">
            {/* 左上角 40x40 圆形返回按钮 */}
            <button
              type="button"
              aria-label="Back"
              onClick={(e) => {
                e.stopPropagation();
                onBack();
              }}
              className="absolute left-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#303030] bg-[#303030]/90 text-[#f5f5f5] backdrop-blur-md transition-colors hover:bg-[#404040] cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            {/* 右上角悬停可见 Like 点赞计数胶囊 */}
            <button
              type="button"
              aria-label="Like"
              onClick={(e) => {
                e.stopPropagation();
                setLiked((v) => !v);
              }}
              className="absolute right-3 top-3 z-20 flex h-9 items-center gap-1.5 rounded-full bg-black/60 px-2.5 text-sm font-medium text-[#f5f5f5] backdrop-blur-md transition-[opacity,background-color] duration-200 hover:bg-black/80 opacity-100 md:opacity-0 md:group-hover/media:opacity-100 focus-visible:opacity-100 cursor-pointer"
            >
              <span className="pl-0.5 tabular-nums">{likeCount}</span>
              <Heart
                className={`h-4 w-4 transition ${
                  liked ? 'fill-[#ff2a77] text-[#ff2a77]' : 'text-white'
                }`}
              />
            </button>

            {activeGalleryIdx >= 0 && extraImages[activeGalleryIdx] ? (
              <img
                src={extraImages[activeGalleryIdx]}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-full object-contain"
              />
            ) : project.videoUrl ? (
              <video
                key={project.videoUrl}
                src={project.videoUrl}
                poster={project.posterUrl || undefined}
                autoPlay
                loop
                muted
                playsInline
                className="max-h-[78vh] w-full object-contain"
              />
            ) : (
              <img
                src={project.posterUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-full object-contain"
              />
            )}
          </div>

          {/* 若客户后台追加了多张长图/截图，显示切换缩略图 */}
          {extraImages.length > 0 && (
            <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setActiveGalleryIdx(-1)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium cursor-pointer ${
                  activeGalleryIdx === -1
                    ? 'pill-item-active'
                    : 'border border-white/10 text-white/65 hover:text-white'
                }`}
              >
                Preview
              </button>
              {extraImages.map((u, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border cursor-pointer ${
                    activeGalleryIdx === idx ? 'border-white' : 'border-white/15 opacity-65'
                  }`}
                >
                  <img src={u} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 右侧操作栏（w-full md:w-[290px] lg:w-[310px]） */}
        <div className="flex w-full shrink-0 flex-col md:w-[280px] lg:w-[300px] md:py-1 md:pr-1">
          <h3 className="text-xl font-bold leading-tight text-[#f5f5f5]">{project.title}</h3>
          <span className="mt-0.5 text-sm text-[#ababab]">{project.category}</span>

          {/* 主分割冰白高光胶囊按钮 */}
          <div className="glossy-white-pill mt-5 flex h-11 w-full items-center overflow-hidden rounded-full border-t-2 border-white">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="flex h-full flex-1 items-center justify-center gap-2 pl-4 pr-2 text-sm font-semibold text-[#09090b] transition hover:opacity-90 cursor-pointer"
            >
              {project.liveUrl ? (
                <>
                  <span>Visit Live Site</span>
                  <ExternalLink className="h-4 w-4" />
                </>
              ) : isPremium ? (
                <>
                  <Lock className="h-4 w-4" />
                  <span>Go Unlimited</span>
                </>
              ) : (
                <span>Copy Prompt</span>
              )}
            </button>
            <button
              type="button"
              aria-label="More copy options"
              onClick={() => onCopyPrompt(project)}
              className="flex h-full w-10 items-center justify-center border-l border-black/10 text-[#09090b] transition hover:bg-black/5 cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Unlock MCP 按钮 */}
          <button
            type="button"
            onClick={() => onCopyPrompt(project)}
            className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 text-sm font-semibold text-[#f5f5f5] transition-colors hover:border-white/25 hover:bg-white/[0.03] cursor-pointer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
                stroke="#D97757"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <span>Unlock MCP</span>
          </button>

          {/* Remix with AI 按钮 */}
          <button
            type="button"
            onClick={() => onCopyPrompt(project)}
            className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 text-sm font-semibold text-[#f5f5f5] transition-colors hover:border-white/25 hover:bg-white/[0.03] cursor-pointer"
          >
            <svg width="20" height="15" viewBox="0 0 28 22" fill="none">
              <defs>
                <linearGradient id="remix-m" x1="0" y1="0" x2="28" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ff7eb3" />
                  <stop offset="55%" stopColor="#d946ef" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
              <path
                d="M3 19V5.5C3 3.8 5.1 3.1 6.1 4.5L11.8 12.8C12.6 13.9 14.2 13.9 15 12.8L20.7 4.5C21.7 3.1 23.8 3.8 23.8 5.5V19"
                stroke="url(#remix-m)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Remix with AI</span>
          </button>

          {/* 若客户后台填写了自定义项目简介，则清晰展示 */}
          {project.summary && (
            <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs leading-relaxed text-[#c4c4cc]">
              {project.role && (
                <div className="mb-1 font-semibold text-white">{project.role}</div>
              )}
              <p>{project.summary}</p>
            </div>
          )}

          {/* Sponsored */}
          <div className="pt-5">
            <span className="block pb-1.5 text-[10px] leading-none text-[#ababab]/45">
              Sponsored
            </span>
            <div className="flex flex-col gap-1.5">
              <a
                href="https://aistudio.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl py-1.5 pr-3 transition hover:bg-white/[0.04]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#1f2026]">
                  <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-blue-500 via-emerald-400 to-amber-300" />
                </span>
                <span className="text-xs font-semibold text-[#f5f5f5]">Build in AI Studio</span>
              </a>
              <a
                href="https://manus.im"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl py-1.5 pr-3 transition hover:bg-white/[0.04]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#1f2026] text-[11px] font-bold text-white">
                  M
                </span>
                <span className="text-xs font-semibold text-[#f5f5f5]">Build in Manus</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 下方关联推荐瀑布流 */}
      {relatedProjects.length > 0 && (
        <MasonryGrid
          items={relatedProjects}
          onSelect={onSelectProject}
          onCopyPrompt={onCopyPrompt}
        />
      )}
    </section>
  );
};
