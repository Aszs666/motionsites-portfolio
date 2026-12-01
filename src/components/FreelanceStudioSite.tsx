import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Film,
  Mail,
  Maximize2,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import type { ClientProfile, ProjectItem } from '../types';
import { StudioCinemaBackdrop } from './StudioCinemaBackdrop';
import { CaseStudyPage } from './CaseStudyPage';
import { AboutResumeContactPage } from './AboutResumeContactPage';
import { InteractiveTiltCard, MagneticButton } from './InteractiveTiltCard';
import type { PortfolioPageRoute } from './PersonalPortfolioSite';

interface FreelanceStudioSiteProps {
  profile: ClientProfile;
  route: PortfolioPageRoute;
  onNavigate: (next: PortfolioPageRoute, opts?: { preserveScroll?: boolean }) => void;
}

const STUDIO_MARQUEE_ITEMS = [
  'CG PRODUCT FILM · 4K 60FPS',
  'INTERACTIVE WEBGL LAUNCH',
  'HOUDINI FLUID & SIMULATION',
  'LUXURY PACKAGING 3D',
  'GLOBAL KEYNOTE MOTION KV',
  'HEADLESS E-COMMERCE 3D',
  '48H RAPID STORYBOARD PITCH',
];

/**
 * 接单型（独立商业导演 / 创意设计开发工作室）专属高转化站点引擎：
 * 彻底区别于个人求职简历站，围绕甲方决策链路设计：
 * 1. 首屏：钛金宽银幕动态光影 + 右侧可实时切台 3D 导演监视器（Showreel Monitor）+ 档期余量呼吸灯
 * 2. 信任背书：无缝滚动能力与制片规格跑马灯
 * 3. 案例展映：双巨幕主推大卡 + 3 列商业委托归档（共 8 部高清动态成片）
 * 4. 服务套餐：首页直出 3D 追光服务包（明确交付物与周期），点击「选此方案」自动联动下方询价台
 * 5. 极速锁档期：胶囊点选式项目需求生成器 + 一键复制立项单与微信直联
 */
export const FreelanceStudioSite: React.FC<FreelanceStudioSiteProps> = ({
  profile,
  route,
  onNavigate,
}) => {
  const ui = profile.uiCopy || {};
  const [reelIndex, setReelIndex] = useState(0);
  const [reelModalOpen, setReelModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('全部');
  const [selectedService, setSelectedService] = useState<string>(
    profile.services?.[0]?.title || '三维产品短片（CG Product Film）'
  );
  const [selectedBudget, setSelectedBudget] = useState<string>('3w – 8w');
  const [selectedTimeline, setSelectedTimeline] = useState<string>('1个月内启动');
  const [briefNote, setBriefNote] = useState<string>('');
  const [briefCopied, setBriefCopied] = useState<boolean>(false);
  const [copiedWx, setCopiedWx] = useState<boolean>(false);

  const returnContextRef = useRef<{ from: 'home' | 'work'; scrollY: number }>({
    from: 'home',
    scrollY: 0,
  });

  useEffect(() => {
    setReelIndex(0);
    setActiveCategory('全部');
    if (profile.services?.[0]?.title) {
      setSelectedService(profile.services[0].title);
    }
  }, [profile.clientSlug, profile.services]);

  const reelProjects = useMemo(() => profile.projects.slice(0, 3), [profile.projects]);
  const currentReel = reelProjects[reelIndex] || profile.projects[0];

  const categories = useMemo(() => {
    const set = new Set<string>(['全部', ...profile.categories]);
    profile.projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [profile.categories, profile.projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === '全部') return profile.projects;
    return profile.projects.filter((p) => p.category === activeCategory);
  }, [profile.projects, activeCategory]);

  const scrollToSection = (id: string) => {
    if (route.page !== 'home') {
      onNavigate({ page: 'home' });
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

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

  const handleSelectPackage = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToSection('studio-booking');
  };

  const handleGenerateBrief = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `【商业委托档期咨询 — ${profile.name}】\n1. 意向合作模块：${selectedService}\n2. 预算评估区间：${selectedBudget}\n3. 期望启动周期：${selectedTimeline}\n4. 项目补充说明：${briefNote || '请发送近期同类成片报价单并沟通档期'}`;
    navigator.clipboard.writeText(text).catch(() => {});
    setBriefCopied(true);
    setTimeout(() => setBriefCopied(false), 3500);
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

  const studioStats =
    profile.studioStats && profile.studioStats.length > 0
      ? profile.studioStats
      : [
          { value: '40+', label: '商业品牌全案交付' },
          { value: '48h', label: '极速分镜与报价响应' },
          { value: '100%', label: '按期交付率与源码移交' },
        ];

  const marqueeList =
    profile.marqueeItems && profile.marqueeItems.length > 0
      ? profile.marqueeItems
      : STUDIO_MARQUEE_ITEMS;

  const budgetList =
    profile.budgetOptions && profile.budgetOptions.length > 0
      ? profile.budgetOptions
      : ['1w – 3w', '3w – 8w', '8w – 20w', '20w+ 年度框架'];

  const timelineList =
    profile.timelineOptions && profile.timelineOptions.length > 0
      ? profile.timelineOptions
      : ['2周内急单', '1个月内启动', '下季度新品', '档期灵活'];

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#f5f5f5]">
      {/* ① 顶部工作室悬浮控制台导航栏 */}
      <header className="sticky top-0 z-40 border-b border-amber-200/[0.08] bg-[#070709]/80 backdrop-blur-xl print:hidden">
        <div className="mx-auto flex max-w-[1420px] items-center justify-between px-4 py-3.5 sm:px-6">
          {/* 左侧工作室徽标 + 档期余量状态 */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'home' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 text-left outline-none cursor-pointer"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/35 bg-gradient-to-b from-amber-400/25 to-amber-600/10 text-xs font-black tracking-tighter text-amber-300">
                {profile.name.replace(/\s+/g, '').slice(0, 2).toUpperCase()}
              </span>
              <span className="text-[16px] font-extrabold tracking-tight text-white">
                {profile.name}
              </span>
            </button>

            {profile.availability && (
              <span className="hidden items-center gap-2 rounded-full border border-amber-400/20 bg-amber-500/[0.08] px-3 py-1 text-[11.5px] font-medium text-amber-200 md:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span>{profile.availability}</span>
              </span>
            )}
          </div>

          {/* 中间商业接单导向导航 */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'home' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition cursor-pointer ${
                route.page === 'home'
                  ? 'bg-white/10 text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {ui.navHome || '展映首页'}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'work' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition cursor-pointer ${
                route.page === 'work' || route.page === 'detail'
                  ? 'bg-white/10 text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {ui.navWork || '代表案例'} ({profile.projects.length})
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('studio-services')}
              className="hidden rounded-full px-3.5 py-1.5 text-[13.5px] font-medium text-white/65 transition hover:text-white sm:inline-flex cursor-pointer"
            >
              {ui.navServices || '服务与周期'}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'about', sub: 'about' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition cursor-pointer ${
                route.page === 'about'
                  ? 'bg-white/10 text-white'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              {ui.navAbout || '关于导演'}
            </button>
          </nav>

          {/* 右侧香槟金高转化询价主按钮 */}
          <MagneticButton
            onClick={() => scrollToSection('studio-booking')}
            className="champagne-gold-pill inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-5 text-[13px] font-bold cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{ui.navTopCta || '锁档期 / 询价'}</span>
          </MagneticButton>
        </div>
      </header>

      <main className="relative z-10">
        {/* ==================== 路由 1：接单型工作室旗舰首页 ==================== */}
        {route.page === 'home' && (
          <>
            {/* 首屏：左商业定位 + 右 3D 交互三联导演监视器（Showreel Monitor） */}
            <section className="relative isolate mx-auto max-w-[1420px] px-4 pb-12 pt-9 sm:px-6 sm:pt-14">
              <StudioCinemaBackdrop />

              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* 左栏（6列）：高辨识度商业导演主张 */}
                <div className="lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-400/[0.07] px-3.5 py-1 text-[11.5px] font-semibold tracking-wider text-amber-200 uppercase">
                    <Film className="h-3.5 w-3.5 text-amber-400" />
                    <span>{profile.roleTitle}</span>
                  </div>

                  <h1
                    className="mt-4 text-[42px] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] text-white sm:text-[64px]"
                    style={{
                      fontFamily: '"Roboto Flex", sans-serif',
                      fontVariationSettings: '"wdth" 142',
                    }}
                  >
                    <span className="block">{profile.heroTitle}</span>
                    {profile.heroTitleLine2 && (
                      <span className="mt-1 block bg-gradient-to-r from-amber-200 via-amber-400 to-orange-300 bg-clip-text text-transparent">
                        {profile.heroTitleLine2}
                      </span>
                    )}
                  </h1>

                  <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-zinc-300/85">
                    {profile.heroSubtitle}
                  </p>

                  {/* 工作室硬指标信任胶囊（后台可完全自定义） */}
                  {studioStats.length > 0 && (
                    <div className="mt-6 grid max-w-lg grid-cols-3 gap-3 border-y border-white/[0.08] py-4">
                      {studioStats.map((st, idx) => (
                        <div key={idx}>
                          <div
                            className={`text-[22px] font-extrabold tabular-nums ${
                              idx === 0 ? 'text-amber-300' : 'text-white'
                            }`}
                          >
                            {st.value}
                          </div>
                          <div className="text-[11.5px] text-white/50">{st.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-3.5">
                    <MagneticButton
                      onClick={() => scrollToSection('studio-booking')}
                      className="champagne-gold-pill inline-flex h-13 items-center gap-2 rounded-full px-7 text-[15px] font-bold cursor-pointer"
                    >
                      <span>{profile.ctaText || '定制项目方案与报价'}</span>
                      {!profile.ctaText?.includes('→') && <ArrowRight className="h-4 w-4" />}
                    </MagneticButton>

                    <MagneticButton
                      onClick={() => setReelModalOpen(true)}
                      className="inline-flex h-13 items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-6 text-[14px] font-semibold text-white backdrop-blur-md transition hover:border-amber-300/40 hover:bg-white/10 cursor-pointer"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-black">
                        <Play className="h-3 w-3 fill-current ml-0.5" />
                      </span>
                      <span>{profile.secondaryCtaText || '影院模式播放 Showreel'}</span>
                    </MagneticButton>
                  </div>
                </div>

                {/* 右栏（6列）：3D 追光可切台导演监视器（Showreel Monitor） */}
                <div className="lg:col-span-6">
                  <InteractiveTiltCard
                    maxTilt={4.5}
                    glareColor="rgba(251, 191, 36, 0.16)"
                    className="rounded-[24px] border border-amber-200/15 bg-[#111115]/90 p-2.5 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                  >
                    {/* 监视器顶部状态条 */}
                    <div className="mb-2 flex items-center justify-between px-2 pt-0.5 text-[11px] font-mono text-white/55">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="font-semibold text-white/85">
                          {ui.monitorLabel || 'DIRECTOR MONITOR · 4K RAW'}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setReelModalOpen(true)}
                        className="inline-flex items-center gap-1 text-amber-300 hover:underline cursor-pointer"
                      >
                        <Maximize2 className="h-3 w-3" />
                        <span>全屏展映</span>
                      </button>
                    </div>

                    {/* 16:9 实时视频画面 */}
                    {currentReel && (
                      <div
                        onClick={() => openProjectDetail(currentReel, 'home')}
                        className="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-black ring-1 ring-white/10"
                      >
                        {currentReel.videoUrl ? (
                          <video
                            key={currentReel.videoUrl}
                            src={currentReel.videoUrl}
                            poster={currentReel.posterUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <img
                            src={currentReel.posterUrl}
                            alt={currentReel.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        )}

                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-4">
                          <div className="flex items-end justify-between gap-3">
                            <div>
                              <span className="text-[11px] font-semibold text-amber-300">
                                {currentReel.category} · {currentReel.clientOrBrand || currentReel.year}
                              </span>
                              <h3 className="mt-0.5 text-[17px] font-bold text-white">
                                {currentReel.title}
                              </h3>
                            </div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                              <span>查看制作拆解</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 监视器底部 3 频道实时切换键 */}
                    <div className="mt-2.5 grid grid-cols-3 gap-2">
                      {reelProjects.map((rp, idx) => {
                        const active = idx === reelIndex;
                        return (
                          <button
                            key={rp.id}
                            type="button"
                            onClick={() => setReelIndex(idx)}
                            className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                              active
                                ? 'border-amber-400/50 bg-amber-400/12 text-white'
                                : 'border-white/[0.06] bg-white/[0.02] text-white/55 hover:bg-white/[0.06] hover:text-white'
                            }`}
                          >
                            <div className="text-[10px] font-mono text-amber-300/85">
                              REEL 0{idx + 1}
                            </div>
                            <div className="mt-0.5 truncate text-[12px] font-semibold">
                              {rp.title}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </InteractiveTiltCard>
                </div>
              </div>
            </section>

            {/* ② 无缝滚动制片规格与服务能力信任跑马灯 */}
            <div className="overflow-hidden border-y border-white/[0.07] bg-[#0b0b0f] py-3.5">
              <div className="studio-marquee-track items-center gap-10">
                {[...marqueeList, ...marqueeList].map((txt, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-10 text-[12px] font-bold tracking-[0.16em] text-white/45 uppercase"
                  >
                    <span>{txt}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400/60" />
                  </span>
                ))}
              </div>
            </div>

            {/* ③ 商业委托代表作矩阵（前 2 部宽银幕巨幕主推 + 其余 6 部三列高密展映 = 8 部满排无空列！） */}
            <section className="mx-auto max-w-[1420px] px-4 py-14 sm:px-6">
              <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                    {ui.worksEyebrow || 'Selected Commissions'}
                  </span>
                  <h2 className="mt-1 text-[26px] font-extrabold tracking-tight text-white sm:text-[32px]">
                    {ui.worksTitle || '商业委托成片与互动全案'}
                  </h2>
                </div>

                {/* 分类胶囊筛选 */}
                <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-[#111116] p-1 no-scrollbar">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                        activeCategory === cat
                          ? 'bg-amber-400 text-black font-bold'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* 双巨幕旗舰案例（当处于「全部」时顶部两列大画幅镇场） */}
              {activeCategory === '全部' && filteredProjects.length >= 2 && (
                <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {filteredProjects.slice(0, 2).map((item) => (
                    <StudioWorkCard
                      key={item.id}
                      item={item}
                      large
                      onSelect={() => openProjectDetail(item, 'home')}
                    />
                  ))}
                </div>
              )}

              {/* 三列标准商业案例网格（6 张整整齐齐排满 2 行，绝无空列！） */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {(activeCategory === '全部' && filteredProjects.length >= 2
                  ? filteredProjects.slice(2)
                  : filteredProjects
                ).map((item) => (
                  <StudioWorkCard
                    key={item.id}
                    item={item}
                    onSelect={() => openProjectDetail(item, 'home')}
                  />
                ))}
              </div>
            </section>

            {/* ④ 首页直出：可承接服务套餐、标准交付物与周期（3D 追光卡片 + 一键带入下方询价台） */}
            {profile.services && profile.services.length > 0 && (
              <section
                id="studio-services"
                className="border-t border-white/[0.07] bg-[#0a0a0e] py-16"
              >
                <div className="mx-auto max-w-[1420px] px-4 sm:px-6">
                  <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                        {ui.servicesEyebrow || 'Services & Deliverables'}
                      </span>
                      <h2 className="mt-1 text-[26px] font-extrabold tracking-tight text-white sm:text-[32px]">
                        {ui.servicesTitle || '可委托服务模块与交付标准'}
                      </h2>
                    </div>
                    <p className="max-w-md text-[13.5px] text-white/55">
                      {ui.servicesSubtitle ||
                        '支持从创意分镜到上线代码的全案承接，也支持嵌入品牌内部团队负责专项三维视觉环节'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {profile.services.map((srv, idx) => {
                      const isSelected = selectedService === srv.title;
                      return (
                        <InteractiveTiltCard
                          key={srv.title}
                          maxTilt={4}
                          glareColor="rgba(245, 158, 11, 0.14)"
                          onClick={() => handleSelectPackage(srv.title)}
                          className={`flex cursor-pointer flex-col justify-between rounded-3xl border p-6 transition ${
                            isSelected
                              ? 'border-amber-400/60 bg-gradient-to-b from-[#171510] to-[#101014]'
                              : 'border-white/10 bg-[#111116] hover:border-white/25'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="rounded-full bg-amber-400/15 px-3 py-0.5 text-xs font-bold text-amber-300">
                                PACKAGE 0{idx + 1}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-white/50">
                                <Clock className="h-3.5 w-3.5" />
                                <span>{srv.timeline}</span>
                              </span>
                            </div>

                            <h3 className="mt-4 text-[20px] font-bold text-white">{srv.title}</h3>
                            <p className="mt-3 text-[14px] leading-relaxed text-zinc-400">
                              交付清单：{srv.deliverables}
                            </p>
                          </div>

                          <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4">
                            <span className="text-xs font-medium text-white/55">
                              {ui.serviceCardNote || '含 2 轮分镜/动态细节精修'}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[13px] font-bold text-amber-300">
                              <span>选此方案评估报价</span>
                              <ArrowRight className="h-4 w-4" />
                            </span>
                          </div>
                        </InteractiveTiltCard>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}

            {/* ⑤ 首页底部闭环：胶囊点选式极速档期与报价评估舱 */}
            <section id="studio-booking" className="mx-auto max-w-[1420px] px-4 py-16 sm:px-6">
              <div className="grid grid-cols-1 gap-8 rounded-[28px] border border-amber-300/20 bg-gradient-to-br from-[#14120e] via-[#101015] to-[#0b0b0f] p-6 sm:p-10 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-amber-400 uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{ui.bookingEyebrow || 'Book a Production Slot'}</span>
                    </span>
                    <h2 className="mt-2 text-[28px] font-extrabold leading-tight text-white sm:text-[34px]">
                      {ui.bookingTitle || '30 秒生成立项需求单，锁定近期制作档期'}
                    </h2>
                    <p className="mt-3 text-[14px] leading-relaxed text-white/60">
                      {ui.bookingSubtitle ||
                        '点选右侧合作模块与预算范围，一键生成标准商务询价单并复制微信号，24 小时内反馈同类成片参考与详细排期报价。'}
                    </p>
                  </div>

                  {/* 直接联系卡片 */}
                  <div className="mt-8 space-y-3 rounded-2xl border border-white/10 bg-black/40 p-5">
                    <div className="text-xs font-semibold text-white/45 uppercase">
                      {ui.directContactTitle || '制片人 / 导演直联通道'}
                    </div>
                    {profile.wechat && (
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs text-white/50">商务微信 WeChat</div>
                          <div className="text-[15px] font-bold text-white">{profile.wechat}</div>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyWechat}
                          className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-black hover:bg-white/90 cursor-pointer"
                        >
                          {copiedWx ? '已复制微信号' : '复制微信'}
                        </button>
                      </div>
                    )}
                    {profile.email && (
                      <div className="border-t border-white/10 pt-2.5 text-xs text-white/65">
                        商务邮箱：{profile.email}
                      </div>
                    )}
                  </div>
                </div>

                {/* 右侧胶囊点选交互式需求配置器 */}
                <form onSubmit={handleGenerateBrief} className="space-y-5 lg:col-span-7">
                  <div>
                    <label className="block text-xs font-semibold text-white/60">
                      1. 选择委托服务模块
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        ...(profile.services || []).map((s) => s.title),
                        '全案定制 / 联合承制',
                      ].map((title) => (
                        <button
                          key={title}
                          type="button"
                          onClick={() => setSelectedService(title)}
                          className={`rounded-full border px-4 py-2 text-[13px] font-medium transition cursor-pointer ${
                            selectedService === title
                              ? 'border-amber-400 bg-amber-400 text-black font-bold'
                              : 'border-white/12 bg-white/[0.04] text-white/75 hover:border-white/30'
                          }`}
                        >
                          {title}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-white/60">
                        2. 预计项目预算 (RMB)
                      </label>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {budgetList.map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => setSelectedBudget(b)}
                            className={`rounded-xl border py-2 text-[12.5px] font-medium transition cursor-pointer ${
                              selectedBudget === b
                                ? 'border-amber-400/80 bg-amber-400/15 text-amber-200 font-bold'
                                : 'border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.07]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/60">
                        3. 期望交付时间节点
                      </label>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {timelineList.map((tl) => (
                          <button
                            key={tl}
                            type="button"
                            onClick={() => setSelectedTimeline(tl)}
                            className={`rounded-xl border py-2 text-[12.5px] font-medium transition cursor-pointer ${
                              selectedTimeline === tl
                                ? 'border-amber-400/80 bg-amber-400/15 text-amber-200 font-bold'
                                : 'border-white/10 bg-white/[0.03] text-white/70 hover:bg-white/[0.07]'
                            }`}
                          >
                            {tl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/60">
                      4. 产品形态或参考风格补充（选填）
                    </label>
                    <textarea
                      rows={2}
                      value={briefNote}
                      onChange={(e) => setBriefNote(e.target.value)}
                      placeholder="例如：智能穿戴新品首发 45 秒三维短片 + 官网互动首屏..."
                      className="mt-2 w-full rounded-xl border border-white/12 bg-black/50 px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-amber-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="champagne-gold-pill flex h-12 w-full items-center justify-center gap-2 rounded-full text-[14.5px] font-extrabold cursor-pointer"
                  >
                    {briefCopied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-900" />
                        <span>已生成并复制立项咨询单！请添加左侧微信直接发送</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>{ui.bookingSubmitLabel || '一键生成并复制项目询价单'}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </section>
          </>
        )}

        {/* ==================== 路由 2：全部商业案例归档页 /work ==================== */}
        {route.page === 'work' && (
          <section className="mx-auto max-w-[1420px] px-4 pb-20 pt-10 sm:px-6">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-[28px] font-extrabold text-white sm:text-[36px]">
                  {ui.worksTitle || '全部商业委托作品'} ({profile.projects.length})
                </h1>
                <p className="mt-1 text-sm text-white/55">
                  {ui.workArchiveSubtitle || '涵盖硬件产品大片、虚拟空间零售与品牌互动首发全案'}
                </p>
              </div>

              <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-[#111116] p-1 no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-amber-400 text-black font-bold'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((item) => (
                <StudioWorkCard
                  key={item.id}
                  item={item}
                  onSelect={() => openProjectDetail(item, 'work')}
                />
              ))}
            </div>
          </section>
        )}

        {/* ==================== 路由 3：独立案例详情页 ==================== */}
        {route.page === 'detail' && activeProject && (
          <div className="mx-auto max-w-[1420px] px-4 sm:px-6">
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
              onGoAboutOrContact={() => scrollToSection('studio-booking')}
            />
          </div>
        )}

        {/* ==================== 路由 4：关于导演 / 合作咨询页 ==================== */}
        {route.page === 'about' && (
          <div className="mx-auto max-w-[1420px] px-4 sm:px-6">
            <AboutResumeContactPage
              profile={profile}
              subView={route.sub}
              onChangeSubView={(sub) => onNavigate({ page: 'about', sub })}
            />
          </div>
        )}
      </main>

      {/* 全屏影院 Showreel 灯箱 */}
      {reelModalOpen && currentReel && (
        <div
          onClick={() => setReelModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-lg sm:p-10"
        >
          <button
            type="button"
            onClick={() => setReelModalOpen(false)}
            className="fixed right-6 top-6 rounded-full border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-amber-300/25 bg-black shadow-2xl"
          >
            {currentReel.videoUrl ? (
              <video
                src={currentReel.videoUrl}
                poster={currentReel.posterUrl}
                autoPlay
                loop
                controls
                playsInline
                className="aspect-video w-full object-contain"
              />
            ) : (
              <img src={currentReel.posterUrl} alt={currentReel.title} className="w-full" />
            )}
          </div>
        </div>
      )}

      {/* 页脚 */}
      <footer className="border-t border-white/[0.07] bg-[#060608] py-8 print:hidden">
        <div className="mx-auto flex max-w-[1420px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="text-xs text-white/50">
            <span className="font-bold text-white">{profile.name}</span> · {profile.location}
          </div>
          <div className="flex items-center gap-3">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/75 hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{profile.email}</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white/65 hover:bg-white/10 cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

/**
 * 工作室商业成片卡片（内置视口懒播放 + 3D 钛金追光 + 商业转化结果标签）
 */
const StudioWorkCard: React.FC<{
  item: ProjectItem;
  large?: boolean;
  onSelect: () => void;
}> = ({ item, large = false, onSelect }) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(large);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { rootMargin: '280px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !item.videoUrl) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView, item.videoUrl]);

  return (
    <div ref={wrapRef}>
      <InteractiveTiltCard
        maxTilt={3.8}
        glareColor="rgba(245, 158, 11, 0.13)"
        onClick={onSelect}
        className="group cursor-pointer rounded-2xl border border-white/[0.08] bg-[#101015] p-2.5 transition hover:border-amber-300/35"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#16171c]">
          <img
            src={item.posterUrl}
            alt={item.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          {item.videoUrl && inView && (
            <video
              ref={videoRef}
              src={item.videoUrl}
              poster={item.posterUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        <div className="relative z-10 px-1.5 pb-1 pt-3">
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-white/45">
            <span>
              {item.category} {item.year ? `· ${item.year}` : ''}
            </span>
            {item.metrics?.[0] && (
              <span className="text-amber-300 font-semibold">
                {item.metrics[0].value} {item.metrics[0].label}
              </span>
            )}
          </div>

          <div className="mt-1 flex items-center justify-between gap-2">
            <h3
              className={`${
                large ? 'text-[18px]' : 'text-[15.5px]'
              } font-bold text-white transition group-hover:text-amber-200 truncate`}
            >
              {item.title}
            </h3>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/45 transition group-hover:translate-x-0.5 group-hover:text-amber-300" />
          </div>

          {large && item.tagline && (
            <p className="mt-1 line-clamp-1 text-[13px] text-white/60">{item.tagline}</p>
          )}
        </div>
      </InteractiveTiltCard>
    </div>
  );
};
