import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronRight,
  Copy,
  FileText,
  Mail,
  Search,
  TrendingUp,
  X,
} from 'lucide-react';
import type { ClientProfile, MetricItem, ProjectItem } from '../types';
import { HeroBackground } from './HeroBackground';
import { PortfolioCard } from './PortfolioCard';
import { CaseStudyPage } from './CaseStudyPage';
import { AboutResumeContactPage } from './AboutResumeContactPage';
import {
  AnimatedMetricValue,
  InteractiveTiltCard,
  MagneticButton,
} from './InteractiveTiltCard';

export type PortfolioPageRoute =
  | { page: 'home' }
  | { page: 'work' }
  | { page: 'detail'; slug: string }
  | { page: 'about'; sub: 'about' | 'resume' | 'contact' };

interface PersonalPortfolioSiteProps {
  profile: ClientProfile;
  route: PortfolioPageRoute;
  onNavigate: (next: PortfolioPageRoute, opts?: { preserveScroll?: boolean }) => void;
}

function getMasonryColCount(width: number, isLight: boolean): number {
  if (isLight) {
    if (width >= 1024) return 3;
    if (width >= 640) return 2;
    return 1;
  }
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  return 2;
}

/**
 * 瑞士精密工程十字准星装饰点（用于浅色版构建 Apple / Vercel 级工业图纸精度感）
 */
const SwissCrosshair: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    className={`pointer-events-none select-none text-slate-400/75 ${className}`}
  >
    <path d="M5.5 0V11M0 5.5H11" stroke="currentColor" strokeWidth="1" />
  </svg>
);

export const PersonalPortfolioSite: React.FC<PersonalPortfolioSiteProps> = ({
  profile,
  route,
  onNavigate,
}) => {
  const isLight = profile.theme === 'editorial-light';
  const ui = profile.uiCopy || {};
  const [sortFilter, setSortFilter] = useState<'all' | 'featured' | 'live'>('all');
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedWx, setCopiedWx] = useState(false);
  const [colCount, setColCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getMasonryColCount(window.innerWidth, isLight) : 4
  );

  const categoryScrollRef = useRef<HTMLDivElement | null>(null);
  const returnContextRef = useRef<{ from: 'home' | 'work'; scrollY: number }>({
    from: 'home',
    scrollY: 0,
  });

  useEffect(() => {
    setActiveCategory('全部');
    setSortFilter('all');
    setSearchQuery('');
    setColCount(getMasonryColCount(window.innerWidth, isLight));
  }, [profile.clientSlug, isLight]);

  useEffect(() => {
    const onResize = () => setColCount(getMasonryColCount(window.innerWidth, isLight));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isLight]);

  const categories = useMemo(() => {
    const set = new Set<string>(['全部', ...profile.categories]);
    profile.projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [profile.categories, profile.projects]);

  const filteredProjects = useMemo(() => {
    return profile.projects.filter((item) => {
      if (activeCategory !== '全部' && item.category !== activeCategory) return false;
      if (sortFilter === 'featured' && !item.featured) return false;
      if (sortFilter === 'live' && !item.liveUrl) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${item.title} ${item.tagline || ''} ${item.category} ${item.role || ''} ${(
          item.tags || []
        ).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [profile.projects, activeCategory, sortFilter, searchQuery]);

  const masonryColumns = useMemo(() => {
    const cols: Array<Array<{ item: ProjectItem; globalIdx: number }>> = Array.from(
      { length: colCount },
      () => []
    );
    filteredProjects.forEach((item, idx) => {
      cols[idx % colCount].push({ item, globalIdx: idx });
    });
    return cols;
  }, [filteredProjects, colCount]);

  // 自动提取该客户所有项目的核心代表性量化成果，填入浅色版首屏「核心战绩舱」，支持点击直接跳入对应案例
  const heroMetrics = useMemo(() => {
    const collected: Array<MetricItem & { project: ProjectItem }> = [];
    for (const proj of profile.projects) {
      if (proj.metrics) {
        for (const m of proj.metrics) {
          collected.push({ ...m, project: proj });
          if (collected.length >= 4) break;
        }
      }
      if (collected.length >= 4) break;
    }
    return collected;
  }, [profile.projects]);

  const openProjectDetail = (item: ProjectItem, sourcePage: 'home' | 'work') => {
    returnContextRef.current = {
      from: sourcePage,
      scrollY: window.scrollY,
    };
    onNavigate({ page: 'detail', slug: item.slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromDetail = () => {
    const ctx = returnContextRef.current;
    onNavigate({ page: ctx.from }, { preserveScroll: true });
    requestAnimationFrame(() => {
      setTimeout(() => {
        window.scrollTo({ top: ctx.scrollY, behavior: 'instant' as ScrollBehavior });
      }, 20);
    });
  };

  const handlePrimaryCta = () => {
    if (profile.goalType === 'freelance') {
      onNavigate({ page: 'about', sub: 'contact' });
    } else {
      onNavigate({ page: 'about', sub: 'resume' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyWechat = () => {
    if (!profile.wechat) return;
    navigator.clipboard.writeText(profile.wechat);
    setCopiedWx(true);
    setTimeout(() => setCopiedWx(false), 2000);
  };

  const currentDetailIndex =
    route.page === 'detail'
      ? profile.projects.findIndex((p) => p.slug === route.slug)
      : -1;
  const activeProject =
    currentDetailIndex >= 0 ? profile.projects[currentDetailIndex] : null;
  const prevProject =
    currentDetailIndex > 0 ? profile.projects[currentDetailIndex - 1] : null;
  const nextProject =
    currentDetailIndex >= 0 && currentDetailIndex < profile.projects.length - 1
      ? profile.projects[currentDetailIndex + 1]
      : null;

  const hasActiveFilter =
    activeCategory !== '全部' || sortFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <div
      className={`relative min-h-screen transition-colors duration-300 ${
        isLight ? 'bg-[#fafafa] text-slate-900' : 'bg-[#0b0c0d] text-[#f5f5f5]'
      }`}
    >
      {/* ① 顶部导航栏：浅色版采用悬浮磨砂玻璃胶囊岛（Apple / Linear 质感）；暗黑版采用原站通顶无界栏 */}
      <div
        className={`dk-topbar relative z-30 flex items-center gap-3 print:hidden ${
          isLight
            ? 'mx-auto max-w-[1380px] px-4 pt-4 sm:px-6'
            : 'mx-4 py-4 sm:mx-6'
        }`}
      >
        <div
          className={
            isLight
              ? 'flex w-full items-center gap-3 rounded-2xl border border-slate-900/[0.08] bg-white/80 px-4 py-2.5 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl'
              : 'flex w-full items-center gap-3'
          }
        >
          {/* 左侧标识 */}
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'home' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mr-1 inline-flex shrink-0 items-center gap-2.5 text-left outline-none cursor-pointer"
          >
            <svg width="26" height="20" viewBox="0 0 28 22" fill="none">
              <defs>
                <linearGradient id="brand-ribbon" x1="0" y1="0" x2="28" y2="22" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={isLight ? '#09090b' : '#ff7eb3'} />
                  <stop offset="55%" stopColor={isLight ? '#2563eb' : '#d946ef'} />
                  <stop offset="100%" stopColor={isLight ? '#0f172a' : '#6366f1'} />
                </linearGradient>
              </defs>
              <path
                d="M3 19V5.5C3 3.8 5.1 3.1 6.1 4.5L11.8 12.8C12.6 13.9 14.2 13.9 15 12.8L20.7 4.5C21.7 3.1 23.8 3.8 23.8 5.5V19"
                stroke="url(#brand-ribbon)"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className={`text-[17px] font-bold tracking-[-0.02em] ${
                isLight ? 'text-slate-950' : 'text-white'
              }`}
            >
              {profile.name}
            </span>
          </button>

          {/* 导航项 */}
          <nav className="ml-2 flex items-center gap-1">
            {(
              [
                { key: 'home', label: ui.navHome || '首页', active: route.page === 'home' },
                {
                  key: 'work',
                  label: ui.navWork || '作品',
                  active: route.page === 'work' || route.page === 'detail',
                },
                {
                  key: 'about',
                  label: ui.navAbout || '关于我',
                  active: route.page === 'about' && route.sub !== 'contact',
                },
              ] as const
            ).map((nav) => (
              <button
                key={nav.key}
                type="button"
                onClick={() => {
                  if (nav.key === 'home') onNavigate({ page: 'home' });
                  else if (nav.key === 'work') onNavigate({ page: 'work' });
                  else onNavigate({ page: 'about', sub: 'about' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`rounded-full px-3.5 py-1.5 text-[14.5px] transition cursor-pointer ${
                  isLight
                    ? nav.active
                      ? 'bg-slate-900/8 font-semibold text-slate-950'
                      : 'text-slate-500 hover:text-slate-950'
                    : nav.active
                    ? 'font-medium text-[#ececec]'
                    : 'text-[#ececec]/65 hover:text-[#ececec]'
                }`}
              >
                {nav.label}
              </button>
            ))}

            {profile.goalType === 'freelance' && (
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'about', sub: 'contact' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`hidden px-3 py-1.5 text-[14.5px] transition sm:inline-flex cursor-pointer ${
                  route.page === 'about' && route.sub === 'contact'
                    ? isLight
                      ? 'font-semibold text-slate-950'
                      : 'font-medium text-[#ececec]'
                    : isLight
                    ? 'text-slate-500 hover:text-slate-950'
                    : 'text-[#ececec]/65 hover:text-[#ececec]'
                }`}
              >
                联系合作
              </button>
            )}
          </nav>

          {/* 中右辅助角色与状态 */}
          <div className="ml-auto hidden items-center gap-4 lg:flex">
            {profile.roleTitle && (
              <span className={`text-[13.5px] ${isLight ? 'font-medium text-slate-500' : 'text-[#ececec]/65'}`}>
                {profile.roleTitle}
              </span>
            )}
            {profile.availability && (
              <span
                className={`inline-flex items-center gap-1.5 text-[13px] ${
                  isLight
                    ? 'rounded-full border border-emerald-600/20 bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-700'
                    : 'text-[#ececec]/65'
                }`}
              >
                {isLight && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                <span>{profile.availability}</span>
                {!isLight && <span className="dk-badge">OPEN</span>}
              </span>
            )}
          </div>

          {/* 右侧搜索 + 主行动胶囊 */}
          <div className="ml-auto flex items-center gap-2.5 lg:ml-2">
            {(route.page === 'home' || route.page === 'work') && (
              <button
                type="button"
                aria-label="搜索作品"
                onClick={() => setSearchOpen((v) => !v)}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition cursor-pointer ${
                  isLight
                    ? 'text-slate-500 hover:bg-slate-900/5 hover:text-slate-950'
                    : 'text-[#ececec]/65 hover:text-[#ececec]'
                }`}
              >
                <Search className="h-4.5 w-4.5" />
              </button>
            )}

            <button
              type="button"
              onClick={handlePrimaryCta}
              style={
                isLight
                  ? undefined
                  : {
                      background: '#262626',
                      boxShadow:
                        'rgba(0,0,0,.02) 0 0 2px 0, rgba(0,0,0,.03) 0 0 6px 0, rgba(0,0,0,.07) 0 6px 30px 0, rgba(0,0,0,.02) 0 0 0 1px',
                      color: '#ececec',
                      borderRadius: '999px',
                      height: '48px',
                      padding: '0 24px',
                      fontSize: '15px',
                    }
              }
              className={
                isLight
                  ? 'obsidian-tactile-pill inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-5 text-[13.5px] font-semibold cursor-pointer'
                  : 'inline-flex shrink-0 items-center font-medium transition hover:bg-[#303030] cursor-pointer'
              }
            >
              {isLight && <FileText className="h-3.5 w-3.5 opacity-85" />}
              <span>
                {ui.navTopCta || (profile.goalType === 'freelance' ? '预约合作' : '在线简历')}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 主容器 */}
      <main
        className={`relative z-10 ${
          isLight ? 'mx-auto max-w-[1380px] px-4 sm:px-6' : 'mx-4 sm:mx-6'
        }`}
      >
        {(route.page === 'home' || route.page === 'work') && (
          <>
            {route.page === 'home' ? (
              isLight ? (
                /* ==================== 浅色高定首屏：白瓷日光 3D 琴键浮雕 + 瑞士工程十字线框 + Bento 核心战绩舱 ==================== */
                <header className="relative isolate pb-10 pt-7 sm:pt-9">
                  {/* 底层：Three.js 哑光白瓷日光 3D 琴键浮雕墙 */}
                  <HeroBackground variant="light" />

                  {/* 中层：纯净半通透磨砂玻璃容器（透出底层实时流动的丝绸光带） */}
                  <div className="relative rounded-[28px] border border-slate-900/[0.06] bg-white/58 p-5 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md sm:p-8 lg:p-10">
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                      {/* 左栏：高对比价值主张与磁吸行动胶囊 */}
                      <div className="lg:col-span-7">
                        <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-3.5 py-1 text-[11.5px] font-bold tracking-wide text-slate-700 shadow-2xs">
                          <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                          <span>{profile.badge || profile.roleTitle}</span>
                        </div>

                        <h1 className="mt-4 text-[34px] font-extrabold tracking-[-0.035em] text-slate-950 sm:text-[50px] leading-[1.08]">
                          {profile.heroTitle}
                        </h1>

                        <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.75] text-slate-600">
                          {profile.heroSubtitle}
                        </p>

                        {/* 能力方向精密标签带 */}
                        {profile.strengths && profile.strengths.length > 0 && (
                          <div className="mt-5 flex flex-wrap gap-2">
                            {profile.strengths.slice(0, 3).map((st, i) => (
                              <span
                                key={i}
                                className="rounded-lg border border-slate-900/[0.07] bg-white/85 px-3 py-1 text-[12px] font-medium text-slate-700 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition hover:-translate-y-0.5 hover:border-blue-500/30"
                              >
                                {st.split('（')[0]}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <MagneticButton
                            onClick={handlePrimaryCta}
                            className="obsidian-tactile-pill inline-flex h-12 items-center gap-2 rounded-full px-7 text-[14.5px] font-semibold cursor-pointer"
                          >
                            <span>{profile.ctaText || '查看在线完整简历'}</span>
                            <ArrowRight className="h-4 w-4" />
                          </MagneticButton>

                          {profile.wechat && (
                            <MagneticButton
                              onClick={handleCopyWechat}
                              className="inline-flex h-12 items-center gap-2 rounded-full border border-slate-900/12 bg-white/90 px-6 text-[14px] font-semibold text-slate-800 shadow-2xs transition hover:border-slate-900/25 hover:bg-white cursor-pointer"
                            >
                              {copiedWx ? (
                                <>
                                  <Check className="h-4 w-4 text-emerald-600" />
                                  <span>已复制微信号</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 text-slate-500" />
                                  <span>{profile.secondaryCtaText || '复制微信直联'}</span>
                                </>
                              )}
                            </MagneticButton>
                          )}
                        </div>
                      </div>

                      {/* 右栏：3D 追光可交互 Bento 核心商业战绩舱（数字入场滚动 + 点击指标直达对应案例） */}
                      <div className="lg:col-span-5">
                        <InteractiveTiltCard
                          maxTilt={5.2}
                          glareColor="rgba(59, 130, 246, 0.16)"
                          className="light-double-bezel rounded-[24px] p-2.5 backdrop-blur-xl"
                        >
                          <div className="relative z-10 rounded-[18px] border border-slate-900/[0.06] bg-white/92 p-5">
                            <div className="flex items-center justify-between border-b border-slate-900/[0.06] pb-3">
                              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold tracking-wider text-slate-800 uppercase">
                                <TrendingUp className="h-3.5 w-3.5 text-blue-600" />
                                <span>{ui.cockpitTitle || 'Verified Business Impact'}</span>
                              </span>
                              <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 tabular-nums">
                                {ui.cockpitHint || '点击指标看复盘'}
                              </span>
                            </div>

                            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                              {heroMetrics.slice(0, 4).map((m, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => openProjectDetail(m.project, 'home')}
                                  className="group/metric rounded-xl border border-slate-900/[0.06] bg-gradient-to-b from-slate-50/90 to-white p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-md cursor-pointer"
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="text-[22px] font-extrabold tracking-tight text-slate-950 tabular-nums transition-colors group-hover/metric:text-blue-600">
                                      <AnimatedMetricValue value={m.value} />
                                    </div>
                                    <ArrowRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 text-blue-600 transition-all group-hover/metric:translate-x-0 group-hover/metric:opacity-100" />
                                  </div>
                                  <div className="mt-1 line-clamp-1 text-[11.5px] font-medium text-slate-500">
                                    {m.label}
                                  </div>
                                </button>
                              ))}
                            </div>

                            {/* 最近一段核心履历背书条 */}
                            {profile.experiences && profile.experiences[0] && (
                              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-950 px-4 py-3 text-white">
                                <div className="min-w-0 pr-2">
                                  <div className="text-[10.5px] font-medium text-white/55">
                                    最近任职 · {profile.experiences[0].period}
                                  </div>
                                  <div className="truncate text-[13px] font-bold">
                                    {profile.experiences[0].company} · {profile.experiences[0].title.split('（')[0]}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => onNavigate({ page: 'about', sub: 'resume' })}
                                  className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-white/25 cursor-pointer"
                                >
                                  履历 →
                                </button>
                              </div>
                            )}
                          </div>
                        </InteractiveTiltCard>
                      </div>
                    </div>
                  </div>
                </header>
              ) : (
                /* ==================== 暗黑动效首屏：1:1 motionsites.ai 通顶构图 ==================== */
                <header className="relative isolate flex flex-col items-center pb-10 pt-12 sm:pt-16 text-center">
                  <HeroBackground variant="dark" />

                  <div className="relative mb-6 pb-2 pt-2 text-center">
                    <h1 className="hero-neon-title text-[44px] font-extrabold uppercase leading-[0.95] text-white sm:text-[72px]">
                      {profile.heroTitle}
                      {profile.heroTitleLine2 && (
                        <span className="block" style={{ color: 'rgb(255, 219, 232)' }}>
                          {profile.heroTitleLine2}
                        </span>
                      )}
                    </h1>
                    <p className="hero-subtitle-font mt-3 text-sm text-white/80">
                      {profile.heroSubtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handlePrimaryCta}
                    className="glossy-white-pill mb-3 flex h-14 cursor-pointer items-center justify-center gap-1.5 rounded-full border-t-2 border-white px-8 py-2 text-lg font-semibold transition-opacity hover:opacity-90"
                  >
                    <span>
                      {profile.ctaText ||
                        (profile.goalType === 'freelance'
                          ? '发起项目委托 →'
                          : '查看简历与经历 →')}
                    </span>
                  </button>
                </header>
              )
            ) : (
              /* /work 独立目录紧凑页头 */
              <div className="pb-6 pt-6 sm:pt-8">
                <h1
                  className={`text-[26px] sm:text-[32px] font-extrabold tracking-tight ${
                    isLight ? 'text-slate-950' : 'text-white'
                  }`}
                >
                  全部作品目录
                </h1>
              </div>
            )}

            {/* 搜索展开框 */}
            {searchOpen && (
              <div className="mx-auto mb-5 mt-2 max-w-md">
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-4 h-4 w-4 opacity-45" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索项目名称、角色或技术关键词..."
                    className={`w-full rounded-full border py-2.5 pl-10 pr-9 text-[14px] outline-none ${
                      isLight
                        ? 'border-slate-300 bg-white text-slate-900 shadow-xs focus:border-slate-900'
                        : 'border-white/15 bg-[#151619] text-white focus:border-[#ff2a77]'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 opacity-50 hover:opacity-100 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* 一体式胶囊筛选栏 */}
            <div className="mb-6 flex flex-nowrap items-center justify-between gap-2 md:gap-6">
              <div
                className={`hidden shrink-0 items-center rounded-full border p-1 sm:inline-flex ${
                  isLight
                    ? 'border-slate-900/[0.08] bg-white/85 shadow-2xs backdrop-blur-md'
                    : 'border-white/10'
                }`}
              >
                {(
                  [
                    { key: 'all', label: '全部作品' },
                    { key: 'featured', label: '代表案例' },
                    { key: 'live', label: '线上可访问' },
                  ] as const
                ).map((tab) => {
                  const active = sortFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setSortFilter(tab.key)}
                      className={`rounded-full px-5 py-1.5 text-[13.5px] font-medium transition cursor-pointer ${
                        active
                          ? isLight
                            ? 'bg-slate-950 text-white shadow-xs'
                            : 'pill-item-active'
                          : isLight
                          ? 'text-slate-600 hover:text-slate-950'
                          : 'border border-transparent text-white/72 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                className={`relative flex min-w-0 flex-1 items-center rounded-full border p-1 ${
                  isLight
                    ? 'border-slate-900/[0.08] bg-white/85 shadow-2xs backdrop-blur-md'
                    : 'border-white/10'
                }`}
              >
                <div
                  ref={categoryScrollRef}
                  className={`flex w-full items-center gap-1 overflow-x-auto pr-11 no-scrollbar ${
                    isLight ? '' : 'category-fade-mask'
                  }`}
                >
                  {categories.map((cat) => {
                    const active = activeCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        className={`shrink-0 rounded-full px-5 py-1.5 text-[13.5px] font-medium transition cursor-pointer ${
                          active
                            ? isLight
                              ? 'bg-slate-950 text-white shadow-xs'
                              : 'pill-item-active'
                            : isLight
                            ? 'text-slate-600 hover:text-slate-950'
                            : 'border border-transparent text-white/72 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {!isLight && (
                  <button
                    type="button"
                    aria-label="向右滚动分类"
                    onClick={() =>
                      categoryScrollRef.current?.scrollBy({ left: 240, behavior: 'smooth' })
                    }
                    className="absolute right-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#1d1e22] text-white/80 hover:bg-[#2a2b30] hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="shrink-0">
                {hasActiveFilter ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('全部');
                      setSortFilter('all');
                      setSearchQuery('');
                    }}
                    className={`rounded-full border px-5 py-2 text-[13.5px] font-medium transition cursor-pointer ${
                      isLight
                        ? 'border-slate-300 bg-white text-slate-800 shadow-2xs hover:bg-slate-50'
                        : 'border-white/10 text-white/85 hover:bg-white/[0.06]'
                    }`}
                  >
                    重置筛选
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'about', sub: 'about' })}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-[13.5px] font-semibold transition cursor-pointer ${
                      isLight
                        ? 'border-slate-900/[0.09] bg-white/90 text-slate-800 shadow-2xs hover:border-slate-900/25'
                        : 'border-white/10 text-white/80 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <span>关于本人</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* 作品网格（暗黑 4 列 12px 间距；浅色 3 列双层光学画框 18px 间距） */}
            <div className="pb-20">
              {filteredProjects.length === 0 ? (
                <div
                  className={`rounded-2xl border py-20 text-center ${
                    isLight ? 'border-slate-200 bg-white' : 'border-white/10 bg-[#121214]'
                  }`}
                >
                  <p className="text-sm opacity-75">当前分类下暂无项目</p>
                </div>
              ) : (
                <div
                  className="flex items-start"
                  style={{ gap: isLight ? '18px' : '12px' }}
                >
                  {masonryColumns.map((colEntries, colIdx) => (
                    <div
                      key={colIdx}
                      className={`flex min-w-0 flex-1 flex-col ${isLight ? 'gap-5' : 'gap-5'}`}
                    >
                      {colEntries.map(({ item, globalIdx }) => (
                        <PortfolioCard
                          key={item.id}
                          item={item}
                          index={globalIdx}
                          theme={profile.theme || 'motion-dark'}
                          eagerVideo={globalIdx < 10}
                          onSelect={(p) =>
                            openProjectDetail(p, route.page === 'work' ? 'work' : 'home')
                          }
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {route.page === 'detail' && activeProject && (
          <CaseStudyPage
            project={activeProject}
            profile={profile}
            prevProject={prevProject}
            nextProject={nextProject}
            relatedProjects={profile.projects.filter((p) => p.id !== activeProject.id)}
            onBackToList={handleBackFromDetail}
            onSelectProject={(item) => {
              onNavigate({ page: 'detail', slug: item.slug });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoAboutOrContact={() => {
              onNavigate({
                page: 'about',
                sub: profile.goalType === 'freelance' ? 'contact' : 'resume',
              });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route.page === 'about' && (
          <AboutResumeContactPage
            profile={profile}
            subView={route.sub}
            onChangeSubView={(sub) => onNavigate({ page: 'about', sub })}
          />
        )}
      </main>

      {/* 页脚 */}
      <footer
        className={`border-t py-8 print:hidden ${
          isLight ? 'border-slate-200/90 bg-white/80' : 'border-white/[0.06] bg-[#090a0b]'
        }`}
      >
        <div
          className={`flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center ${
            isLight ? 'mx-auto max-w-[1380px] px-4 sm:px-6' : 'mx-4 sm:mx-6'
          }`}
        >
          <div className="flex flex-wrap items-center gap-3 text-[13px]">
            <span className="font-semibold">{profile.name}</span>
            <span className="opacity-45">·</span>
            <span className="opacity-60">{profile.roleTitle || profile.badge}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {profile.wechat && (
              <button
                type="button"
                onClick={handleCopyWechat}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                  isLight
                    ? 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    : 'border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/10'
                }`}
              >
                {copiedWx ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedWx ? '已复制微信号' : `微信：${profile.wechat}`}</span>
              </button>
            )}

            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  isLight
                    ? 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100'
                    : 'border-white/10 bg-white/[0.03] text-white/80 hover:bg-white/10'
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{profile.email}</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="返回顶部"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border cursor-pointer ${
                isLight
                  ? 'border-slate-200 text-slate-600 hover:bg-slate-100'
                  : 'border-white/10 text-white/65 hover:bg-white/10'
              }`}
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
