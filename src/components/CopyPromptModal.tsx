import React, { useState } from 'react';
import { ArrowRight, Film, Image as ImageIcon, Sparkles, X } from 'lucide-react';
import type { ProjectItem } from '../types';

interface CopyPromptModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * 1:1 复刻 motionsites.ai 点击复制图标弹出的 "Prompt copied, now make it yours." 引导框
 */
export const CopyPromptModal: React.FC<CopyPromptModalProps> = ({ project, onClose }) => {
  const [tab, setTab] = useState<'video' | 'images'>('video');

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] rounded-3xl border border-white/12 bg-[#141519] p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-[16px] font-bold text-white">Prompt copied, now make it yours.</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-white/55 transition hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Video / Images Tab */}
        <div className="mt-4 grid grid-cols-2 rounded-full border border-white/10 bg-[#1c1d22] p-1">
          <button
            type="button"
            onClick={() => setTab('video')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[13px] font-medium transition cursor-pointer ${
              tab === 'video' ? 'bg-[#32343d] text-white' : 'text-white/65 hover:text-white'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>Video</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('images')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[13px] font-medium transition cursor-pointer ${
              tab === 'images' ? 'bg-[#32343d] text-white' : 'text-white/65 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Images</span>
          </button>
        </div>

        {/* 预览卡片 */}
        <div className="mt-3.5 rounded-2xl border border-white/[0.07] bg-[#1a1b20] p-4 text-center">
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-[#22242c]">
            {tab === 'video' && project.videoUrl ? (
              <video
                src={project.videoUrl}
                poster={project.posterUrl}
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={project.posterUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <h4 className="mt-4 text-[15px] font-bold text-white">
            {tab === 'video' ? 'Remake any video' : 'Generate custom visuals'}
          </h4>
          <p className="mt-1 text-[12px] text-white/55">
            Click a video and describe it. Our AI remakes it for your brand.
          </p>

          <a
            href={project.liveUrl || 'https://motionsites.ai/'}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white px-5 text-[13px] font-semibold text-[#111] transition hover:bg-white/90"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#d946ef]" />
            <span>{project.liveUrl ? 'Open Live Website' : 'Try it in Studio'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Sponsored */}
        <div className="mt-4">
          <div className="text-[10px] font-semibold tracking-wider text-white/35 uppercase">
            Sponsored
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2.5">
            <a
              href="https://manus.im"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-[#1e1f25] text-[12px] font-semibold text-white transition hover:bg-[#272930]"
            >
              <span>Build in Manus</span>
            </a>
            <a
              href="https://aistudio.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 bg-[#1e1f25] text-[12px] font-semibold text-white transition hover:bg-[#272930]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-blue-500 via-emerald-400 to-amber-400" />
              <span>AI Studio</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
