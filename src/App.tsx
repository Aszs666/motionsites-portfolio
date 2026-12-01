import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Layers,
  Menu,
  Search,
  Settings2,
  X,
} from 'lucide-react';
import { DEFAULT_PORTFOLIO_STORE, MOTIONSITES_CATEGORIES } from './data/defaultPortfolios';
import type { PortfolioStore, ProjectItem } from './types';
import { loadPortfolioStore } from './utils/media';
import { HeroBackground } from './components/HeroBackground';
import { MasonryGrid } from './components/MasonryGrid';
import { ProjectDetailView } from './components/ProjectDetailView';
import { CopyPromptModal } from './components/CopyPromptModal';
import { PromoBanner } from './components/PromoBanner';
import { AdminStudio } from './components/AdminStudio';
import { PersonalPortfolioSite, type PortfolioPageRoute } from './components/PersonalPortfolioSite';
import { FreelanceStudioSite } from './components/FreelanceStudioSite';

type SortTab = 'Featured' | 'Popular' | 'Recent';
type PricingFilter = 'all' | 'free' | 'premium';

function parseLocation() {
  const params = new URLSearchParams(window.location.search);
  const path = window.location.pathname;
  const isAdmin =
    params.get('admin') === '1' || window.location.hash === '#/admin' || path === '/admin';
  const clientSlug = params.get('p') || '';
  const promptSlug = params.get('prompt') || null;

  let route: PortfolioPageRoute = { page: 'home' };
  if (path === '/work') {
    route = { page: 'work' };
  } else if (path.startsWith('/work/')) {
    const slug = decodeURIComponent(path.slice('/work/'.length)).replace(/\/+$/, '');
    if (slug) route = { page: 'detail', slug };
  } else if (path === '/about') {
    route = { page: 'about', sub: 'about' };
  } else if (path === '/resume') {
    route = { page: 'about', sub: 'resume' };
  } else if (path === '/contact') {
    route = { page: 'about', sub: 'contact' };
  } else if (params.get('work')) {
    route = { page: 'detail', slug: params.get('work')! };
  }

  return { isAdmin, clientSlug, promptSlug, route };
}

export const App: React.FC = () => {
  const [store, setStore] = useState<PortfolioStore>(DEFAULT_PORTFOLIO_STORE);
  const [loc, setLoc] = useState(parseLocation);
  const [switcherCollapsed, setSwitcherCollapsed] = useState(true);

  // motionsites 原站复刻模式专属状态
  const [siteMode, setSiteMode] = useState<'Sites' | 'Dashboards'>('Sites');
  const [sortTab, setSortTab] = useState<SortTab>('Featured');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [pricingFilter, setPricingFilter] = useState<PricingFilter>('all');
  const [pricingDropdownOpen, setPricingDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedModalProject, setCopiedModalProject] = useState<ProjectItem | null>(null);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [logoError, setLogoError] = useState(false);

  const categoryScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    loadPortfolioStore(DEFAULT_PORTFOLIO_STORE).then((loaded) => {
      // 自动合并新增的标准客户样板，保证演示时 4 套样板齐全
      setStore({
        defaultClient: loaded.defaultClient || DEFAULT_PORTFOLIO_STORE.defaultClient,
        portfolios: {
          ...DEFAULT_PORTFOLIO_STORE.portfolios,
          ...(loaded.portfolios || {}),
        },
      });
    });
  }, []);

  useEffect(() => {
    const sync = () => setLoc(parseLocation());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const activeSlug = loc.clientSlug || store.defaultClient;
  const profile =
    store.portfolios[activeSlug] ||
    store.portfolios[store.defaultClient] ||
    DEFAULT_PORTFOLIO_STORE.portfolios['designer-job'];

  // 动态网页标题（每个独立案例页与关于页拥有明确标题）
  useEffect(() => {
    if (profile.goalType === 'motionsites-clone') {
      document.title = 'MotionSites — Unlimited Motion Website Prompts & Designs';
      return;
    }
    if (loc.route.page === 'detail') {
      const detailSlug = loc.route.slug;
      const p = profile.projects.find((item) => item.slug === detailSlug);
      document.title = p ? `${p.title} — ${profile.name}作品集` : `${profile.name} · 个人作品集`;
    } else if (loc.route.page === 'work') {
      document.title = `全部作品 — ${profile.name}`;
    } else if (loc.route.page === 'about') {
      document.title =
        loc.route.sub === 'resume'
          ? `在线简历 — ${profile.name}`
          : loc.route.sub === 'contact'
          ? `联系合作 — ${profile.name}`
          : `关于我 — ${profile.name}`;
    } else {
      document.title = `${profile.name} — ${profile.roleTitle || '个人作品集'}`;
    }
  }, [profile, loc.route]);

  const navigatePortfolio = (
    nextRoute: PortfolioPageRoute,
    opts?: { clientSlug?: string; admin?: boolean }
  ) => {
    const targetClient = opts?.clientSlug !== undefined ? opts.clientSlug : activeSlug;
    let pathname = '/';
    if (opts?.admin) {
      pathname = '/admin';
    } else if (nextRoute.page === 'work') {
      pathname = '/work';
    } else if (nextRoute.page === 'detail') {
      pathname = `/work/${encodeURIComponent(nextRoute.slug)}`;
    } else if (nextRoute.page === 'about') {
      pathname =
        nextRoute.sub === 'resume'
          ? '/resume'
          : nextRoute.sub === 'contact'
          ? '/contact'
          : '/about';
    }

    const params = new URLSearchParams();
    if (targetClient && targetClient !== store.defaultClient) {
      params.set('p', targetClient);
    }
    const qs = params.toString();
    window.history.pushState({}, '', `${pathname}${qs ? `?${qs}` : ''}`);
    setLoc(parseLocation());
  };

  const updateRawCloneUrl = (patch: { admin?: boolean; prompt?: string | null }) => {
    const url = new URL(window.location.href);
    url.pathname = '/';
    if (activeSlug !== store.defaultClient) url.searchParams.set('p', activeSlug);
    if (patch.admin !== undefined) {
      if (patch.admin) url.searchParams.set('admin', '1');
      else url.searchParams.delete('admin');
    }
    if (patch.prompt !== undefined) {
      if (patch.prompt) url.searchParams.set('prompt', patch.prompt);
      else url.searchParams.delete('prompt');
    }
    window.history.pushState({}, '', url.toString());
    setLoc(parseLocation());
  };

  // 进入建站与收资料后台
  if (loc.isAdmin) {
    return (
      <AdminStudio
        store={store}
        activeClientSlug={profile.clientSlug}
        onChangeClient={(slug) => navigatePortfolio({ page: 'home' }, { clientSlug: slug, admin: true })}
        onUpdateStore={setStore}
        onExitStudio={() => navigatePortfolio({ page: 'home' }, { clientSlug: profile.clientSlug })}
      />
    );
  }

  const isLocalPreview =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';

  // 本地演示切换台（方便一键对比 3 类职业客户定制效果 vs motionsites 原站 1:1 复刻 + 进入后台）
  const renderDemoSwitcher = () => {
    if (!isLocalPreview) return null;
    if (switcherCollapsed) {
      return (
        <button
          type="button"
          onClick={() => setSwitcherCollapsed(false)}
          className="fixed bottom-12 right-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-[#ff2a77]/50 bg-[#141118]/95 px-3.5 py-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-md hover:bg-[#1f1826] cursor-pointer print:hidden"
        >
          <Layers className="h-3.5 w-3.5 text-[#ff2a77]" />
          <span>切换客户样板 / 后台</span>
        </button>
      );
    }

    return (
      <div className="fixed bottom-12 right-4 z-50 w-[300px] rounded-2xl border border-white/15 bg-[#121318]/95 p-3.5 text-white shadow-2xl backdrop-blur-xl print:hidden">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[12px] font-bold text-pink-200">
            <Layers className="h-3.5 w-3.5 text-[#ff2a77]" />
            <span>客户定制样板演示切换（仅本地可见）</span>
          </span>
          <button
            type="button"
            onClick={() => setSwitcherCollapsed(true)}
            title="收起面板"
            className="rounded p-0.5 text-white/45 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-1.5">
          {Object.values(store.portfolios).map((c) => {
            const active = c.clientSlug === profile.clientSlug;
            return (
              <button
                key={c.clientSlug}
                type="button"
                onClick={() => {
                  navigatePortfolio({ page: 'home' }, { clientSlug: c.clientSlug });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-[12px] font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#ff2a77] text-white shadow-sm'
                    : 'bg-white/[0.05] text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="truncate">{c.templateLabel || c.name}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigatePortfolio({ page: 'home' }, { clientSlug: profile.clientSlug, admin: true })}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white text-black py-2 text-[12px] font-bold transition hover:bg-white/90 cursor-pointer"
        >
          <Settings2 className="h-3.5 w-3.5" />
          <span>打开收资料与换图后台 (/admin)</span>
        </button>
      </div>
    );
  };

  // 接单型商业导演 / 创意工作室采用专属钛金影院级展映与询价布局
  if (profile.goalType === 'freelance') {
    return (
      <>
        <FreelanceStudioSite
          profile={profile}
          route={loc.route}
          onNavigate={(nextRoute) => navigatePortfolio(nextRoute)}
        />
        {renderDemoSwitcher()}
      </>
    );
  }

  // 求职型 / 展示型客户采用标准个人作品集站（支持暗黑动效与纯净白底双皮肤）
  if (profile.goalType !== 'motionsites-clone') {
    return (
      <>
        <PersonalPortfolioSite
          profile={profile}
          route={loc.route}
          onNavigate={(nextRoute) => navigatePortfolio(nextRoute)}
        />
        {renderDemoSwitcher()}
      </>
    );
  }

  // 否则渲染 motionsites.ai 1:1 原始复刻站
  const rawActiveProject = loc.promptSlug
    ? profile.projects.find((item) => item.slug === loc.promptSlug) || null
    : null;

  const filteredRawProjects = profile.projects.filter((item) => {
    if (activeCategory !== 'All') {
      const catLower = activeCategory.toLowerCase();
      const matched =
        item.category.toLowerCase() === catLower ||
        item.filterTags?.some((t) => t.toLowerCase() === catLower) ||
        (catLower.includes('portfolio') && item.category.toLowerCase().includes('portfolio'));
      if (!matched) return false;
    }
    if (pricingFilter === 'free' && item.buttonType === 'crown') return false;
    if (pricingFilter === 'premium' && item.buttonType !== 'crown') return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (
        !`${item.title} ${item.category} ${item.promptText || ''}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  if (sortTab === 'Popular') {
    filteredRawProjects.sort((a, b) => (b.likes || 0) - (a.likes || 0));
  } else if (sortTab === 'Recent') {
    filteredRawProjects.reverse();
  }

  const hasRawFilter =
    activeCategory !== 'All' || pricingFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="relative min-h-screen bg-[#0b0c0d] text-[#f5f5f5]">
      <div className="dk-topbar relative z-30 mx-4 flex items-center gap-3 py-4 sm:mx-6">
        <a
          href="/"
          aria-label="MotionSites home"
          onClick={(e) => {
            e.preventDefault();
            updateRawCloneUrl({ prompt: null });
          }}
          className="mr-1 inline-flex shrink-0 items-center"
        >
          {profile.logoUrl && !logoError ? (
            <img
              src={profile.logoUrl}
              alt={profile.name}
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-5 w-auto max-w-none object-contain sm:h-7"
            />
          ) : (
            <span className="text-[20px] font-bold text-white">{profile.name}</span>
          )}
        </a>

        <nav className="ml-2 hidden items-center gap-1 sm:flex">
          {(['Sites', 'Dashboards'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setSiteMode(mode);
                updateRawCloneUrl({ prompt: null });
              }}
              className="dk-link cursor-pointer"
              style={{ color: siteMode === mode ? '#ececec' : 'rgba(236, 236, 236, 0.65)' }}
            >
              {mode}
            </button>
          ))}
        </nav>

        <div className="ml-auto hidden items-center lg:flex">
          <button type="button" onClick={() => updateRawCloneUrl({ prompt: null })} className="dk-link cursor-pointer">
            <span>MCP</span>
            <span className="dk-badge">TOP</span>
          </button>
          <button type="button" onClick={() => updateRawCloneUrl({ prompt: null })} className="dk-link cursor-pointer">
            <span>Backgrounds</span>
            <span className="dk-badge">TOP</span>
          </button>
          <button type="button" className="dk-link hidden lg:inline-flex cursor-pointer">
            Academy
          </button>
          <a href="https://studio.motionsites.ai/" target="_blank" rel="noopener noreferrer" className="dk-link">
            Studio
          </a>
          <button
            type="button"
            onClick={() => setActiveCategory('3D & interactive')}
            className="dk-link hidden lg:inline-flex cursor-pointer"
          >
            3D
          </button>
          <button type="button" className="dk-link hidden lg:inline-flex cursor-pointer">
            Affiliate
          </button>
          <button
            type="button"
            onClick={() => updateRawCloneUrl({ admin: true })}
            className="dk-link hidden lg:inline-flex cursor-pointer"
          >
            Submit
          </button>
          <button type="button" className="dk-link cursor-pointer">
            Contact
          </button>
        </div>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className="dk-link cursor-pointer"
            style={{ padding: '0 8px' }}
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => updateRawCloneUrl({ admin: true })}
            style={{
              background: '#262626',
              color: '#ececec',
              borderRadius: '999px',
              height: '48px',
              padding: '0 24px',
              fontSize: '15px',
            }}
            className="inline-flex shrink-0 items-center font-medium transition hover:bg-[#303030] cursor-pointer"
          >
            Sign up
          </button>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => updateRawCloneUrl({ admin: true })}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#1a1a1d] text-white/80 lg:hidden cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>

      <main className="relative z-10 mx-4 sm:mx-6">
        {rawActiveProject ? (
          <ProjectDetailView
            project={rawActiveProject}
            profile={profile}
            relatedProjects={profile.projects.filter((p) => p.id !== rawActiveProject.id)}
            onBack={() => updateRawCloneUrl({ prompt: null })}
            onSelectProject={(item) => {
              updateRawCloneUrl({ prompt: item.slug });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCopyPrompt={(item) => setCopiedModalProject(item)}
          />
        ) : (
          <>
            <header className="relative isolate flex flex-col items-center pb-10 pt-12 sm:pt-16">
              <HeroBackground />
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
                onClick={() => setActiveCategory('Portfolios')}
                className="glossy-white-pill mb-3 flex h-14 cursor-pointer items-center justify-center gap-1 rounded-full border-t-2 border-white px-8 py-2 text-lg font-semibold transition-opacity hover:opacity-90"
              >
                {profile.ctaText || 'Go Unlimited →'}
              </button>
            </header>

            {searchOpen && (
              <div className="mx-auto mb-5 max-w-md">
                <div className="relative flex items-center">
                  <Search className="pointer-events-none absolute left-4 h-4 w-4 text-white/45" />
                  <input
                    type="text"
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search motion websites..."
                    className="w-full rounded-full border border-white/15 bg-[#151619] py-2.5 pl-10 pr-9 text-[14px] text-white outline-none focus:border-[#ff2a77]"
                  />
                </div>
              </div>
            )}

            <div className="mb-6 flex flex-nowrap items-center justify-between gap-2 md:gap-8">
              <div className="hidden shrink-0 items-center rounded-full border border-white/10 p-1 sm:inline-flex">
                {(['Featured', 'Popular', 'Recent'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSortTab(tab)}
                    className={`rounded-full px-5 py-1.5 text-[14px] font-medium transition cursor-pointer ${
                      sortTab === tab
                        ? 'pill-item-active'
                        : 'border border-transparent text-white/72 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="relative flex min-w-0 flex-1 items-center rounded-full border border-white/10 p-1">
                <div
                  ref={categoryScrollRef}
                  className="flex w-full items-center gap-1 overflow-x-auto pr-12 no-scrollbar category-fade-mask"
                >
                  {MOTIONSITES_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`shrink-0 rounded-full px-5 py-1.5 text-[14px] font-medium transition cursor-pointer ${
                        activeCategory === cat
                          ? 'pill-item-active'
                          : 'border border-transparent text-white/72 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    categoryScrollRef.current?.scrollBy({ left: 260, behavior: 'smooth' })
                  }
                  className="absolute right-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#1d1e22] text-white/80 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex shrink-0 items-center gap-2">
                {hasRawFilter && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setPricingFilter('all');
                      setSearchQuery('');
                    }}
                    className="rounded-full border border-white/10 px-4 py-2 text-[13px] font-medium text-white/80 cursor-pointer"
                  >
                    Clear all
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPricingDropdownOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2 text-[14px] font-medium text-white/80 cursor-pointer"
                >
                  <span>Pricing</span>
                  <ChevronDown className="h-4 w-4 text-white/60" />
                </button>
                {pricingDropdownOpen && (
                  <div className="absolute right-0 top-12 z-40 w-36 rounded-2xl border border-white/12 bg-[#18191d] p-1.5 shadow-2xl">
                    {(['all', 'free', 'premium'] as const).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          setPricingFilter(k);
                          setPricingDropdownOpen(false);
                        }}
                        className="flex w-full rounded-xl px-3 py-2 text-left text-[13px] text-white/80 hover:bg-white/10 cursor-pointer"
                      >
                        {k === 'all' ? 'All' : k === 'free' ? 'Free' : 'Premium'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pb-20">
              <MasonryGrid
                items={filteredRawProjects}
                onSelect={(item) => {
                  updateRawCloneUrl({ prompt: item.slug });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onCopyPrompt={(item) => setCopiedModalProject(item)}
              />
            </div>
          </>
        )}
      </main>

      <CopyPromptModal
        project={copiedModalProject}
        onClose={() => setCopiedModalProject(null)}
      />

      {bannerVisible && (
        <PromoBanner
          onClose={() => setBannerVisible(false)}
          onAction={() => setActiveCategory('Portfolios')}
        />
      )}

      {renderDemoSwitcher()}
    </div>
  );
};
