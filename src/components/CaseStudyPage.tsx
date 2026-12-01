import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  FileText,
  Layers,
  Lock,
  Maximize2,
  Share2,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import type { ClientProfile, ProjectItem } from '../types';
import { PortfolioCard } from './PortfolioCard';

interface CaseStudyPageProps {
  project: ProjectItem;
  profile: ClientProfile;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
  relatedProjects: ProjectItem[];
  onBackToList: () => void;
  onSelectProject: (item: ProjectItem) => void;
  onGoAboutOrContact: () => void;
}

/**
 * 「上画廊大舞台 + 下深度复盘 + 底部连续瀑布流」融合详情页：
 * - 第一屏 1:1 采用 motionsites.ai 详情页左右分栏大画幅舞台（10 秒内抓住 HR 视觉注意力，交代本人角色与核心指标）
 * - 向下滚动自然展开 ④背景与约束、⑤个人贡献与关键决策、⑥过程推演灯箱组图（满足业务面试官深度考察，空值自动隐藏）
 * - 底部无缝衔接 4 列动态作品瀑布流，视线不断流
 */
export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  profile,
  relatedProjects,
  onBackToList,
  onSelectProject,
  onGoAboutOrContact,
}) => {
  const isLight = profile.theme === 'editorial-light';
  const ui = profile.uiCopy || {};
  const [unlocked, setUnlocked] = useState(!project.accessPassword);
  const [pwdInput, setPwdInput] = useState('');
  const [pwdError, setPwdError] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ url: string; caption?: string } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setUnlocked(!project.accessPassword);
    setPwdInput('');
    setPwdError(false);
    setLightboxImg(null);
  }, [project.id, project.accessPassword]);

  const relatedCols = useMemo(() => {
    const count = isLight ? 3 : 4;
    const cols: ProjectItem[][] = Array.from({ length: count }, () => []);
    relatedProjects.forEach((item, idx) => {
      cols[idx % count].push(item);
    });
    return cols;
  }, [relatedProjects, isLight]);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md py-24 px-4 text-center">
        <div
          className={`rounded-3xl border p-8 ${
            isLight ? 'border-zinc-200 bg-white shadow-lg' : 'border-[#303030] bg-[#121214]'
          }`}
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/15 text-amber-400">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className={`mt-4 text-xl font-bold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
            该案例受保密协议保护
          </h2>
          <p className={`mt-2 text-sm ${isLight ? 'text-zinc-500' : 'text-white/55'}`}>
            请输入访问口令查看完整项目拆解
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pwdInput.trim() === project.accessPassword) {
                setUnlocked(true);
                setPwdError(false);
              } else {
                setPwdError(true);
              }
            }}
            className="mt-5 space-y-3"
          >
            <input
              type="password"
              value={pwdInput}
              onChange={(e) => setPwdInput(e.target.value)}
              placeholder="输入访问口令"
              className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none ${
                isLight
                  ? 'border-zinc-300 bg-zinc-50 text-zinc-900'
                  : 'border-white/15 bg-black/50 text-white focus:border-[#ff2a77]'
              }`}
            />
            {pwdError && <p className="text-xs text-red-500">口令不正确，请重试</p>}
            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={onBackToList}
                className={`flex-1 rounded-full border py-2.5 text-sm font-medium cursor-pointer ${
                  isLight ? 'border-zinc-300 text-zinc-700' : 'border-white/15 text-white/80'
                }`}
              >
                返回列表
              </button>
              <button
                type="submit"
                className={`flex-1 rounded-full py-2.5 text-sm font-semibold cursor-pointer ${
                  isLight ? 'bg-zinc-900 text-white' : 'glossy-white-pill'
                }`}
              >
                解锁查看
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const processList = [
    ...(project.processMedia || []),
    ...(project.galleryUrls || []).map((url) => ({ url, caption: '项目过程与界面细节' })),
  ];

  const hasBackground = Boolean(
    project.background || (project.constraints && project.constraints.length > 0)
  );
  const hasContributions = Boolean(
    (project.contributions && project.contributions.length > 0) ||
      (project.keyDecisions && project.keyDecisions.length > 0)
  );
  const hasDeepDive = hasBackground || hasContributions || processList.length > 0 || Boolean(project.feedback);

  return (
    <section className="pb-20 pt-2">
      {/* ==================== 第一层：1:1 原版左右分栏画廊大舞台 ==================== */}
      <div
        className={`mb-10 flex flex-col gap-5 overflow-hidden rounded-[24px] border p-3 sm:p-4 lg:flex-row lg:items-start ${
          isLight
            ? 'border-zinc-200 bg-white shadow-xs'
            : 'border-[#303030] bg-[#121212]'
        }`}
      >
        {/* 左侧高清视频 / 成品大图主舞台 */}
        <div className="min-w-0 w-full lg:flex-1">
          <div className="group/media relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-[#070709]">
            {/* 左上角 40x40 圆形返回按钮（点击返回并恢复原筛选与滚动条位置） */}
            <button
              type="button"
              aria-label="返回作品列表"
              onClick={(e) => {
                e.stopPropagation();
                onBackToList();
              }}
              className="absolute left-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#3a3a3e] bg-[#262629]/90 text-[#f5f5f5] backdrop-blur-md transition-colors hover:bg-[#38383d] cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            {/* 右上角悬停浮现原图灯箱按钮 */}
            {project.posterUrl && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxImg({ url: project.posterUrl, caption: project.title });
                }}
                className="absolute right-3 top-3 z-20 flex h-9 items-center gap-1.5 rounded-full bg-black/65 px-3 text-xs font-medium text-white backdrop-blur-md transition-opacity duration-200 opacity-100 md:opacity-0 md:group-hover/media:opacity-100 hover:bg-black/85 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>高清封面</span>
              </button>
            )}

            {project.videoUrl ? (
              <video
                key={project.videoUrl}
                src={project.videoUrl}
                poster={project.posterUrl || undefined}
                autoPlay
                loop
                muted
                controls
                playsInline
                className="max-h-[78vh] w-full object-contain"
              />
            ) : (
              <img
                src={project.posterUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                onClick={() => setLightboxImg({ url: project.posterUrl, caption: project.title })}
                className="max-h-[78vh] w-full object-contain cursor-zoom-in"
              />
            )}
          </div>
        </div>

        {/* 右侧精炼信息与行动栏（w-full lg:w-[330px] xl:w-[350px]） */}
        <div className="flex w-full shrink-0 flex-col lg:w-[330px] xl:w-[350px] lg:py-1 lg:pr-1">
          <div className="flex items-center gap-2 text-xs">
            <span className={isLight ? 'text-zinc-500' : 'text-[#ababab]'}>{project.category}</span>
            {project.year && (
              <>
                <span className="opacity-35">·</span>
                <span className={isLight ? 'text-zinc-500' : 'text-[#ababab]'}>{project.year}</span>
              </>
            )}
          </div>

          <h1
            className={`mt-1 text-[21px] font-bold leading-snug tracking-tight ${
              isLight ? 'text-zinc-950' : 'text-[#f5f5f5]'
            }`}
          >
            {project.title}
          </h1>

          {(project.tagline || project.summary) && (
            <p
              className={`mt-2 text-[13.5px] leading-relaxed ${
                isLight ? 'text-zinc-600' : 'text-[#a6a6b0]'
              }`}
            >
              {project.tagline || project.summary}
            </p>
          )}

          {/* 核心量化指标紧凑网格 */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2">
              {project.metrics.slice(0, 4).map((m, idx) => (
                <div
                  key={idx}
                  className={`rounded-xl border px-3 py-2.5 ${
                    isLight
                      ? 'border-zinc-200 bg-zinc-50'
                      : 'border-white/[0.08] bg-[#19191d]'
                  }`}
                >
                  <div
                    className={`text-[18px] font-extrabold tracking-tight ${
                      isLight ? 'text-zinc-950' : 'text-white'
                    }`}
                  >
                    {m.value}
                  </div>
                  <div className={`text-[11px] leading-tight ${isLight ? 'text-zinc-500' : 'text-[#9a9aa4]'}`}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 主行动按钮组（对齐原站右侧胶囊按钮组） */}
          <div className="mt-5 flex flex-col gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition ${
                  isLight
                    ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                    : 'glossy-white-pill border-t-2 border-white hover:opacity-90'
                }`}
              >
                <span>访问线上成品网页</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : hasDeepDive ? (
              <button
                type="button"
                onClick={() => {
                  document.getElementById('case-deep-dive')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                  isLight
                    ? 'bg-zinc-900 text-white hover:bg-zinc-800'
                    : 'glossy-white-pill border-t-2 border-white hover:opacity-90'
                }`}
              >
                <span>阅读下方完整案例复盘</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            ) : null}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                  isLight
                    ? 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100'
                    : 'border-white/15 text-[#f5f5f5] hover:bg-white/[0.04]'
                }`}
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>已复制网址</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    <span>分享本案例</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onGoAboutOrContact}
                className={`flex h-10 items-center justify-center gap-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                  isLight
                    ? 'border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100'
                    : 'border-white/15 text-[#f5f5f5] hover:bg-white/[0.04]'
                }`}
              >
                <FileText className="h-3.5 w-3.5 text-[#ff2a77]" />
                <span>{profile.goalType === 'freelance' ? '发起合作' : '本人简历'}</span>
              </button>
            </div>
          </div>

          {/* 结构化职责与协作署名清单 */}
          {(project.role || project.team || project.clientOrBrand || project.deliverables) && (
            <div
              className={`mt-5 space-y-2.5 border-t pt-4 text-xs ${
                isLight ? 'border-zinc-200' : 'border-white/10'
              }`}
            >
              {project.role && (
                <div>
                  <span className="block font-semibold opacity-45">
                    {ui.detailRoleLabel || '本人承担角色'}
                  </span>
                  <span className="mt-0.5 block leading-relaxed opacity-90">{project.role}</span>
                </div>
              )}
              {project.team && (
                <div>
                  <span className="block font-semibold opacity-45">
                    {ui.detailTeamLabel || '协作团队'}
                  </span>
                  <span className="mt-0.5 block leading-relaxed opacity-75">{project.team}</span>
                </div>
              )}
              {project.deliverables && (
                <div>
                  <span className="block font-semibold opacity-45">
                    {ui.detailDeliverablesLabel || '核心交付物'}
                  </span>
                  <span className="mt-0.5 block leading-relaxed opacity-75">{project.deliverables}</span>
                </div>
              )}
              {project.clientOrBrand && (
                <div>
                  <span className="block font-semibold opacity-45">
                    {ui.detailClientLabel || '归属与公开说明'}
                  </span>
                  <span className="mt-0.5 block leading-relaxed opacity-75">{project.clientOrBrand}</span>
                </div>
              )}
            </div>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`rounded-md px-2 py-0.5 text-[11px] ${
                    isLight
                      ? 'bg-zinc-100 text-zinc-600'
                      : 'bg-white/[0.05] text-[#9e9ea8]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ==================== 第二层：下滚展开的深度复盘模块（空值自动隐藏） ==================== */}
      {hasDeepDive && (
        <div
          id="case-deep-dive"
          className={`mb-14 rounded-[24px] border p-5 sm:p-8 ${
            isLight
              ? 'border-zinc-200 bg-white shadow-2xs'
              : 'border-[#26262a] bg-[#111215]'
          }`}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 左半栏：背景目标与约束 */}
            {hasBackground && (
              <div className={hasContributions ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <div className="flex items-center gap-2">
                  <Target className={`h-4 w-4 ${isLight ? 'text-zinc-900' : 'text-[#ff2a77]'}`} />
                  <h2 className="text-[16px] font-bold">
                    {ui.detailBgTitle || '项目背景与解决目标'}
                  </h2>
                </div>

                {project.background && (
                  <p
                    className={`mt-3 text-[14px] leading-[1.8] ${
                      isLight ? 'text-zinc-600' : 'text-[#b8b9c4]'
                    }`}
                  >
                    {project.background}
                  </p>
                )}

                {project.constraints && project.constraints.length > 0 && (
                  <div
                    className={`mt-4 rounded-xl border p-4 ${
                      isLight ? 'border-zinc-200 bg-zinc-50' : 'border-white/[0.07] bg-black/25'
                    }`}
                  >
                    <div className="text-xs font-semibold opacity-50">
                      {ui.detailConstraintsTitle || '客观边界与约束'}
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[13px] opacity-85">
                      {project.constraints.map((c, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* 右半栏：个人贡献与关键决策 */}
            {hasContributions && (
              <div className={hasBackground ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <div className="flex items-center gap-2">
                  <Sparkles className={`h-4 w-4 ${isLight ? 'text-zinc-900' : 'text-[#ff2a77]'}`} />
                  <h2 className="text-[16px] font-bold">
                    {ui.detailContribTitle || '个人核心工作与关键取舍决策'}
                  </h2>
                </div>

                {project.contributions && project.contributions.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {project.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13.5px] ${
                          isLight
                            ? 'border-zinc-200 bg-zinc-50/70 text-zinc-800'
                            : 'border-white/[0.06] bg-white/[0.02] text-white/85'
                        }`}
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {project.keyDecisions && project.keyDecisions.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.keyDecisions.map((kd, idx) => (
                      <div
                        key={idx}
                        className={`rounded-xl border p-4 ${
                          isLight
                            ? 'border-zinc-200 bg-white'
                            : 'border-white/[0.08] bg-[#16171c]'
                        }`}
                      >
                        <div className="text-[11px] font-bold text-[#ff2a77]">
                          关键决策 0{idx + 1}
                        </div>
                        <h3 className="mt-1 text-[14px] font-bold leading-snug">{kd.title}</h3>
                        <p
                          className={`mt-1.5 text-[12.5px] leading-relaxed ${
                            isLight ? 'text-zinc-600' : 'text-[#a0a1ad]'
                          }`}
                        >
                          {kd.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 过程材料组图 */}
          {processList.length > 0 && (
            <div className={`mt-8 border-t pt-7 ${isLight ? 'border-zinc-200' : 'border-white/10'}`}>
              <div className="mb-4 flex items-center gap-2">
                <Layers className={`h-4 w-4 ${isLight ? 'text-zinc-900' : 'text-[#ff2a77]'}`} />
                <h2 className="text-[16px] font-bold">
                  {ui.detailProcessTitle || '过程推演与方案演进'}
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {processList.map((pm, idx) => (
                  <figure
                    key={idx}
                    onClick={() => setLightboxImg(pm)}
                    className={`group cursor-zoom-in overflow-hidden rounded-xl border ${
                      isLight ? 'border-zinc-200 bg-zinc-50' : 'border-white/10 bg-[#16171c]'
                    }`}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={pm.url}
                        alt={pm.caption}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                      />
                    </div>
                    {pm.caption && (
                      <figcaption className="px-3.5 py-2.5 text-xs opacity-70">
                        {pm.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          {project.feedback && (
            <blockquote
              className={`mt-6 rounded-xl border-l-3 border-[#ff2a77] px-4 py-3 text-[13.5px] ${
                isLight ? 'bg-zinc-100 text-zinc-700' : 'bg-white/[0.03] text-white/80'
              }`}
            >
              “{project.feedback}”
            </blockquote>
          )}
        </div>
      )}

      {/* ==================== 第三层：无缝衔接其余代表作紧凑瀑布流 ==================== */}
      {relatedProjects.length > 0 && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold opacity-90">
              {ui.detailRelatedTitle || '更多代表作品'}
            </h3>
            <button
              type="button"
              onClick={onBackToList}
              className="text-xs opacity-55 hover:opacity-100 cursor-pointer"
            >
              返回列表查看全部 →
            </button>
          </div>

          <div className="flex items-start" style={{ gap: isLight ? '20px' : '12px' }}>
            {relatedCols.map((colItems, cIdx) => (
              <div key={cIdx} className="flex min-w-0 flex-1 flex-col gap-5">
                {colItems.map((item) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    theme={profile.theme || 'motion-dark'}
                    onSelect={onSelectProject}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 原图全屏灯箱 */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 sm:p-8 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="fixed right-5 top-5 rounded-full border border-white/20 bg-black/80 p-2.5 text-white hover:bg-white/15 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxImg.url}
            alt={lightboxImg.caption || ''}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[84vh] max-w-6xl rounded-xl object-contain shadow-2xl"
          />
          {lightboxImg.caption && (
            <p className="mt-3 text-sm text-white/75">{lightboxImg.caption}</p>
          )}
        </div>
      )}
    </section>
  );
};
