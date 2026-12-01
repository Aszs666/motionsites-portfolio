import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileUp,
  Film,
  ImagePlus,
  KeyRound,
  Lock,
  Plus,
  RefreshCw,
  Save,
  Star,
  Trash2,
  UploadCloud,
  UserPlus,
  X,
} from 'lucide-react';
import type {
  ClientGoalType,
  ClientProfile,
  ExperienceItem,
  KeyDecisionItem,
  MetricItem,
  PortfolioStore,
  ProcessMediaItem,
  ProjectItem,
  ServiceScopeItem,
  SiteUiCopy,
  ThemeTone,
} from '../types';
import {
  inspectVideoFile,
  processImageFile,
  savePortfolioStore,
  uploadAsset,
} from '../utils/media';

interface AdminStudioProps {
  store: PortfolioStore;
  activeClientSlug: string;
  onChangeClient: (slug: string) => void;
  onUpdateStore: (next: PortfolioStore) => void;
  onExitStudio: () => void;
}

export const AdminStudio: React.FC<AdminStudioProps> = ({
  store,
  activeClientSlug,
  onChangeClient,
  onUpdateStore,
  onExitStudio,
}) => {
  const profile: ClientProfile =
    store.portfolios[activeClientSlug] || store.portfolios[store.defaultClient];

  const [activeTab, setActiveTab] = useState<'projects' | 'profile'>('projects');
  const [expandedProjectIds, setExpandedProjectIds] = useState<Record<string, boolean>>({});
  const [adminToken, setAdminToken] = useState<string>(
    () => localStorage.getItem('motionsites_admin_token') || ''
  );
  const [compressWebp] = useState(true);
  const [uploadingStatus, setUploadingStatus] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedHrUrl, setCopiedHrUrl] = useState(false);
  const [newClientSlug, setNewClientSlug] = useState('');
  const [showNewClientBox, setShowNewClientBox] = useState(false);

  const batchInputRef = useRef<HTMLInputElement | null>(null);

  const updateProfile = (updater: (prev: ClientProfile) => ClientProfile) => {
    const nextProfile = updater(profile);
    onUpdateStore({
      ...store,
      portfolios: {
        ...store.portfolios,
        [profile.clientSlug]: nextProfile,
      },
    });
    setSaveState('idle');
  };

  const updateProject = (projectId: string, patch: Partial<ProjectItem>) => {
    updateProfile((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === projectId ? { ...p, ...patch } : p)),
    }));
  };

  const toggleProjectExpand = (id: string) => {
    setExpandedProjectIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSaveAll = async () => {
    setSaveState('saving');
    setErrorMsg(null);
    try {
      if (adminToken) {
        localStorage.setItem('motionsites_admin_token', adminToken);
      }
      await savePortfolioStore(store, adminToken);
      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2500);
    } catch (err) {
      setSaveState('error');
      setErrorMsg(err instanceof Error ? err.message : '保存失败');
    }
  };

  const getCleanHrShareUrl = () => {
    const origin = window.location.origin;
    if (profile.clientSlug === store.defaultClient) {
      return `${origin}/`;
    }
    return `${origin}/?p=${encodeURIComponent(profile.clientSlug)}`;
  };

  const handleCopyHrLink = () => {
    navigator.clipboard.writeText(getCleanHrShareUrl());
    setCopiedHrUrl(true);
    setTimeout(() => setCopiedHrUrl(false), 2200);
  };

  // 上传 PDF 简历文件
  const handleUploadResumePdf = async (file?: File) => {
    if (!file) return;
    setUploadingStatus(`正在上传简历文件：${file.name}...`);
    setErrorMsg(null);
    try {
      const ext = (file.name.split('.').pop() || 'pdf').toLowerCase();
      const url = await uploadAsset(file, ext, profile.clientSlug, adminToken);
      updateProfile((p) => ({ ...p, resumeUrl: url }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '上传简历失败');
    } finally {
      setUploadingStatus(null);
    }
  };

  const handleBatchFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMsg(null);

    const newItems: ProjectItem[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const baseTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      setUploadingStatus(`正在处理并上传 (${i + 1}/${files.length})：${file.name}...`);

      try {
        if (file.type.startsWith('video/')) {
          const ext = (file.name.split('.').pop() || 'mp4').toLowerCase();
          const { aspectRatio, posterBlob } = await inspectVideoFile(file);
          const videoUrl = await uploadAsset(file, ext, profile.clientSlug, adminToken);
          const posterUrl = posterBlob
            ? await uploadAsset(posterBlob, 'webp', profile.clientSlug, adminToken)
            : '';

          newItems.push({
            id: `proj-${Date.now()}-${i}`,
            slug: `work-${Date.now().toString(36)}-${i}`,
            title: baseTitle || '新上传动态作品',
            tagline: '一句话概括该项目解决的核心问题与最终成果',
            category: profile.categories[0] || '代表项目',
            year: String(new Date().getFullYear()),
            aspectRatio,
            posterUrl,
            videoUrl,
            featured: true,
            role: '核心负责人',
          });
        } else if (file.type.startsWith('image/')) {
          const processed = await processImageFile(file, {
            keepOriginal: !compressWebp,
          });
          const posterUrl = await uploadAsset(
            processed.blob,
            processed.ext,
            profile.clientSlug,
            adminToken
          );

          newItems.push({
            id: `proj-${Date.now()}-${i}`,
            slug: `work-${Date.now().toString(36)}-${i}`,
            title: baseTitle || '新上传项目案例',
            tagline: '一句话概括该项目解决的核心问题与最终成果',
            category: profile.categories[0] || '代表项目',
            year: String(new Date().getFullYear()),
            aspectRatio: processed.aspectRatio,
            posterUrl,
            featured: true,
            role: '核心负责人',
          });
        }
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : '素材上传失败');
      }
    }

    if (newItems.length > 0) {
      const nextStore: PortfolioStore = {
        ...store,
        portfolios: {
          ...store.portfolios,
          [profile.clientSlug]: {
            ...profile,
            projects: [...newItems, ...profile.projects],
          },
        },
      };
      onUpdateStore(nextStore);
      setUploadingStatus('正在保存更新...');
      try {
        await savePortfolioStore(nextStore, adminToken);
        setSaveState('saved');
        setTimeout(() => setSaveState('idle'), 2000);
      } catch {
        // 手动保存兜底
      }
    }
    setUploadingStatus(null);
  };

  const handleReplaceCover = async (projectId: string, file?: File) => {
    if (!file) return;
    setUploadingStatus(`正在替换封面图：${file.name}...`);
    setErrorMsg(null);
    try {
      const processed = await processImageFile(file, { keepOriginal: !compressWebp });
      const url = await uploadAsset(processed.blob, processed.ext, profile.clientSlug, adminToken);
      updateProject(projectId, {
        posterUrl: url,
        aspectRatio: processed.aspectRatio,
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '替换封面失败');
    } finally {
      setUploadingStatus(null);
    }
  };

  const handleReplaceVideo = async (projectId: string, file?: File) => {
    if (!file) return;
    setUploadingStatus(`正在上传视频：${file.name}...`);
    setErrorMsg(null);
    try {
      const ext = (file.name.split('.').pop() || 'mp4').toLowerCase();
      const { aspectRatio, posterBlob } = await inspectVideoFile(file);
      const videoUrl = await uploadAsset(file, ext, profile.clientSlug, adminToken);
      const patch: Partial<ProjectItem> = { videoUrl, aspectRatio };
      if (posterBlob) {
        patch.posterUrl = await uploadAsset(posterBlob, 'webp', profile.clientSlug, adminToken);
      }
      updateProject(projectId, patch);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '上传视频失败');
    } finally {
      setUploadingStatus(null);
    }
  };

  const handleAppendProcessMedia = async (project: ProjectItem, files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingStatus(`正在上传过程推演组图 (${files.length} 张)...`);
    setErrorMsg(null);
    try {
      const addedItems: ProcessMediaItem[] = [];
      for (let i = 0; i < files.length; i++) {
        const processed = await processImageFile(files[i], { keepOriginal: !compressWebp });
        const url = await uploadAsset(
          processed.blob,
          processed.ext,
          profile.clientSlug,
          adminToken
        );
        addedItems.push({
          url,
          caption: files[i].name.replace(/\.[^/.]+$/, ''),
        });
      }
      const existing: ProcessMediaItem[] = [
        ...(project.processMedia || []),
        ...(project.galleryUrls || []).map((u) => ({ url: u, caption: '项目细节展示' })),
      ];
      updateProject(project.id, {
        processMedia: [...existing, ...addedItems],
        galleryUrls: [],
      });
      setExpandedProjectIds((prev) => ({ ...prev, [project.id]: true }));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '上传组图失败');
    } finally {
      setUploadingStatus(null);
    }
  };

  const moveProject = (idx: number, dir: -1 | 1) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= profile.projects.length) return;
    const nextList = [...profile.projects];
    const [moved] = nextList.splice(idx, 1);
    nextList.splice(targetIdx, 0, moved);
    updateProfile((prev) => ({ ...prev, projects: nextList }));
  };

  const deleteProject = (projectId: string) => {
    updateProfile((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== projectId),
    }));
  };

  const handleCreateClient = () => {
    const cleanSlug = newClientSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, '');
    if (!cleanSlug) return;
    if (store.portfolios[cleanSlug]) {
      onChangeClient(cleanSlug);
      setShowNewClientBox(false);
      setNewClientSlug('');
      return;
    }

    const freshClient: ClientProfile = {
      clientSlug: cleanSlug,
      templateLabel: `定制客户 · ${cleanSlug}`,
      goalType: 'job',
      theme: 'motion-dark',
      name: '客户姓名',
      roleTitle: '目标求职岗位 · 工作年限',
      badge: '目标岗位说明',
      heroTitle: 'SELECTED WORKS',
      heroTitleLine2: 'PORTFOLIO',
      heroSubtitle: '一句话说明职业方向、擅长领域与核心代表成果',
      ctaText: '查看精选案例 →',
      secondaryCtaText: '在线简历',
      availability: '随时可约面',
      location: '上海 / 北京',
      bio: '在此填入个人自述、相关经历与擅长的工作内容...',
      strengths: ['核心能力方向一', '核心能力方向二'],
      experiences: [
        {
          period: '2023.01 — 至今',
          company: '所在公司名称',
          title: '担任职位',
          summary: '主要负责内容与核心业务成果...',
        },
      ],
      education: ['毕业院校 · 专业与学历'],
      awards: [],
      services: [
        {
          title: '核心服务套餐一',
          deliverables: '标准交付物清单说明',
          timeline: '标准周期 2–4 周',
        },
      ],
      categories: ['精选案例', '品牌与视觉', '产品体验'],
      projects: [],
    };

    onUpdateStore({
      ...store,
      portfolios: {
        ...store.portfolios,
        [cleanSlug]: freshClient,
      },
    });
    onChangeClient(cleanSlug);
    setShowNewClientBox(false);
    setNewClientSlug('');
  };

  // 经历列表辅助更新
  const experiences = profile.experiences || [];
  const updateExperience = (idx: number, patch: Partial<ExperienceItem>) => {
    const next = experiences.map((e, i) => (i === idx ? { ...e, ...patch } : e));
    updateProfile((p) => ({ ...p, experiences: next }));
  };

  // 服务列表辅助更新
  const services = profile.services || [];
  const updateService = (idx: number, patch: Partial<ServiceScopeItem>) => {
    const next = services.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    updateProfile((p) => ({ ...p, services: next }));
  };

  // 全站界面栏目词与提示语辅助更新
  const uiCopy: SiteUiCopy = profile.uiCopy || {};
  const updateUiCopy = (key: keyof SiteUiCopy, val: string) => {
    updateProfile((p) => ({
      ...p,
      uiCopy: {
        ...(p.uiCopy || {}),
        [key]: val || undefined,
      },
    }));
  };

  // 接单首屏 3 组信任数字辅助更新
  const studioStats =
    profile.studioStats && profile.studioStats.length > 0
      ? profile.studioStats
      : [
          { value: '40+', label: '商业品牌全案交付' },
          { value: '48h', label: '极速分镜与报价响应' },
          { value: '100%', label: '按期交付率与源码移交' },
        ];

  return (
    <div className="min-h-screen bg-[#0b0c0d] text-[#f5f5f5]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111214]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExitStudio}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-white hover:bg-white/10 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>返回预览网站</span>
            </button>
            <h1 className="text-[15px] font-bold text-white">
              全量文字模块与素材管理后台（零代码编辑全部页面）
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyHrLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ff2a77]/45 bg-[#ff2a77]/15 px-3.5 py-2 text-[13px] font-medium text-pink-100 hover:bg-[#ff2a77]/25 cursor-pointer"
            >
              {copiedHrUrl ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              <span>{copiedHrUrl ? '已复制客户专属链接' : '复制交付给客户的链接'}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saveState === 'saving'}
              className="glossy-white-pill inline-flex items-center gap-1.5 rounded-full border-t border-white px-4 py-2 text-[13px] font-semibold disabled:opacity-60 cursor-pointer"
            >
              {saveState === 'saving' ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : saveState === 'saved' ? (
                <Check className="h-4 w-4 text-emerald-700" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>
                {saveState === 'saving'
                  ? '保存中...'
                  : saveState === 'saved'
                  ? '已保存生效'
                  : '保存全部修改'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {errorMsg && (
          <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-[13px] text-red-200">
            {errorMsg}
          </div>
        )}

        {uploadingStatus && (
          <div className="flex items-center gap-2.5 rounded-xl border border-[#ff2a77]/40 bg-[#ff2a77]/10 px-4 py-3 text-[13px] text-pink-200">
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span>{uploadingStatus}</span>
          </div>
        )}

        {/* 客户站点选择与新建 */}
        <section className="grid grid-cols-1 gap-4 rounded-2xl border border-[#303030] bg-[#121214] p-4 sm:p-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <label className="block text-[12px] font-semibold text-white/55">
              当前编辑的客户站点（点击切换或新建客户）
            </label>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {Object.values(store.portfolios).map((c) => (
                <button
                  key={c.clientSlug}
                  type="button"
                  onClick={() => onChangeClient(c.clientSlug)}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition cursor-pointer ${
                    c.clientSlug === profile.clientSlug
                      ? 'bg-[#ff2a77] text-white'
                      : 'border border-white/10 bg-white/[0.04] text-white/70 hover:text-white'
                  }`}
                >
                  {c.templateLabel || `${c.name} (${c.clientSlug})`}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setShowNewClientBox((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-white/25 px-3 py-1.5 text-[12px] text-white/75 hover:border-white/50 hover:text-white cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>+ 新建客户站点</span>
              </button>
            </div>

            {showNewClientBox && (
              <div className="mt-3 flex max-w-md items-center gap-2">
                <input
                  type="text"
                  value={newClientSlug}
                  onChange={(e) => setNewClientSlug(e.target.value)}
                  placeholder="客户英文网址代号，如 zhangsan"
                  className="flex-1 rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-[13px] text-white outline-none focus:border-[#ff2a77]"
                />
                <button
                  type="button"
                  onClick={handleCreateClient}
                  className="rounded-lg bg-[#ff2a77] px-3.5 py-1.5 text-[13px] font-medium text-white cursor-pointer"
                >
                  立即创建
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 pt-4 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <label className="flex items-center gap-1.5 text-[12px] font-semibold text-white/55">
              <KeyRound className="h-3.5 w-3.5" />
              <span>云端部署口令（本地免填）</span>
            </label>
            <input
              type="password"
              value={adminToken}
              onChange={(e) => setAdminToken(e.target.value)}
              placeholder="线上环境填入 ADMIN_PASSWORD"
              className="mt-1.5 w-full rounded-lg border border-white/12 bg-black/45 px-3 py-1.5 text-[13px] text-white outline-none focus:border-[#ff2a77]"
            />
          </div>
        </section>

        {/* 双表切换导航 */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`rounded-full px-5 py-2 text-[13.5px] font-semibold transition cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-white text-black'
                : 'bg-white/[0.05] text-white/70 hover:text-white'
            }`}
          >
            表二：项目案例全模块编辑与换图 ({profile.projects.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`rounded-full px-5 py-2 text-[13.5px] font-semibold transition cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-white text-black'
                : 'bg-white/[0.05] text-white/70 hover:text-white'
            }`}
          >
            表一：个人/工作室资料、在线简历、服务包与全局文案
          </button>
        </div>

        {/* ==================== 表一：全站个人资料、履历、简历 PDF 与接单配置 ==================== */}
        {activeTab === 'profile' ? (
          <div className="space-y-6">
            {/* 1. 基础身份、皮肤与首屏全字段 */}
            <section className="space-y-4 rounded-2xl border border-[#303030] bg-[#121214] p-5">
              <h2 className="text-[14px] font-bold text-white">
                1. 站点模式、皮肤与首屏全部文案
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="text-[11.5px] text-white/55">站点布局类型</label>
                  <select
                    value={profile.goalType || 'job'}
                    onChange={(e) =>
                      updateProfile((p) => ({ ...p, goalType: e.target.value as ClientGoalType }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-[13px] text-white outline-none"
                  >
                    <option value="job">求职标准型（突出作品复盘与在线简历）</option>
                    <option value="freelance">接单工作室型（钛金监视器+服务报价+询价舱）</option>
                    <option value="showcase">创作展示型（突出作品画廊）</option>
                    <option value="motionsites-clone">motionsites.ai 原站模式</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">视觉主题皮肤（求职/展示型生效）</label>
                  <select
                    value={profile.theme || 'motion-dark'}
                    onChange={(e) =>
                      updateProfile((p) => ({ ...p, theme: e.target.value as ThemeTone }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/60 px-3 py-2 text-[13px] text-white outline-none"
                  >
                    <option value="motion-dark">暗黑 3D 方块光束版（适合设计师/创意开发）</option>
                    <option value="editorial-light">纯净流光丝绸浅色版（适合产品经理/运营/文字）</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">公开姓名 / 工作室名称</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => updateProfile((p) => ({ ...p, name: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">职业方向 / 岗位头衔</label>
                  <input
                    type="text"
                    value={profile.roleTitle || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, roleTitle: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">顶部目标岗位小胶囊（badge）</label>
                  <input
                    type="text"
                    value={profile.badge || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, badge: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">到岗状态 / 档期余量提示</label>
                  <input
                    type="text"
                    value={profile.availability || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, availability: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">所在城市 / 办公方式</label>
                  <input
                    type="text"
                    value={profile.location || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, location: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">作品分类筛选标签（逗号分隔）</label>
                  <input
                    type="text"
                    value={profile.categories.join('，')}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        categories: e.target.value
                          .split(/[,，]/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">首屏大标题（第一行）</label>
                  <input
                    type="text"
                    value={profile.heroTitle}
                    onChange={(e) => updateProfile((p) => ({ ...p, heroTitle: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">首屏大标题（第二行，暗黑/接单版）</label>
                  <input
                    type="text"
                    value={profile.heroTitleLine2 || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, heroTitleLine2: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">首屏主按钮文案</label>
                  <input
                    type="text"
                    value={profile.ctaText || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, ctaText: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11.5px] text-white/55">首屏次按钮文案</label>
                  <input
                    type="text"
                    value={profile.secondaryCtaText || ''}
                    onChange={(e) =>
                      updateProfile((p) => ({ ...p, secondaryCtaText: e.target.value }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11.5px] text-white/55">首屏一句话核心定位（heroSubtitle）</label>
                <input
                  type="text"
                  value={profile.heroSubtitle}
                  onChange={(e) => updateProfile((p) => ({ ...p, heroSubtitle: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                />
              </div>
            </section>

            {/* 2. 关于我、在线简历、工作经历、教育奖项与 PDF 简历上传 */}
            <section className="space-y-4 rounded-2xl border border-[#303030] bg-[#121214] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[14px] font-bold text-white">
                  2. 「关于我 / 在线简历」与联系方式全模块
                </h2>

                <div className="flex items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/12">
                    <FileUp className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{profile.resumeUrl ? '替换 PDF 简历文件' : '上传客户 PDF 简历'}</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={(e) => handleUploadResumePdf(e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                  {profile.resumeUrl && (
                    <button
                      type="button"
                      onClick={() => updateProfile((p) => ({ ...p, resumeUrl: undefined }))}
                      className="text-xs text-red-300 hover:underline cursor-pointer"
                    >
                      清除已绑定 PDF
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="text-[11.5px] text-white/55">微信号 WeChat</label>
                  <input
                    type="text"
                    value={profile.wechat || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, wechat: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] text-white/55">电子邮箱 Email</label>
                  <input
                    type="text"
                    value={profile.email || ''}
                    onChange={(e) => updateProfile((p) => ({ ...p, email: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] text-white/55">
                    外部平台主页（每行一条，格式：名称|网址）
                  </label>
                  <input
                    type="text"
                    placeholder="如 Behance|https://behance.net，多个用逗号分隔"
                    value={(profile.socialLinks || []).map((s) => `${s.label}|${s.url}`).join('，')}
                    onChange={(e) => {
                      const items = e.target.value
                        .split(/[,，]/)
                        .map((seg) => seg.trim())
                        .filter(Boolean)
                        .map((seg) => {
                          const [label, url] = seg.split('|');
                          return { label: (label || '').trim(), url: (url || 'https://').trim() };
                        })
                        .filter((x) => x.label);
                      updateProfile((p) => ({ ...p, socialLinks: items }));
                    }}
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11.5px] text-white/55">个人自述简介（bio）</label>
                <textarea
                  rows={3}
                  value={profile.bio || ''}
                  onChange={(e) => updateProfile((p) => ({ ...p, bio: e.target.value }))}
                  className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                />
              </div>

              <div>
                <label className="text-[11.5px] text-white/55">
                  核心擅长能力条目（每行一条，同时显示在浅色首屏与在线简历中）
                </label>
                <textarea
                  rows={3}
                  value={(profile.strengths || []).join('\n')}
                  onChange={(e) =>
                    updateProfile((p) => ({
                      ...p,
                      strengths: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                />
              </div>

              {/* 工作与核心经历动态增删改 */}
              <div className="space-y-3 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white/80">
                    工作与项目履历列表（共 {experiences.length} 段）
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateProfile((p) => ({
                        ...p,
                        experiences: [
                          ...(p.experiences || []),
                          {
                            period: '2024.01 — 至今',
                            company: '公司/机构名称',
                            title: '职位头衔',
                            summary: '负责的核心业务与量化结果...',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>新增一段经历</span>
                  </button>
                </div>

                {experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-2.5 rounded-xl border border-white/10 bg-black/30 p-3.5 sm:grid-cols-12"
                  >
                    <input
                      type="text"
                      value={exp.period}
                      placeholder="起止时间"
                      onChange={(e) => updateExperience(idx, { period: e.target.value })}
                      className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white sm:col-span-3"
                    />
                    <input
                      type="text"
                      value={exp.company}
                      placeholder="公司名称"
                      onChange={(e) => updateExperience(idx, { company: e.target.value })}
                      className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white sm:col-span-4"
                    />
                    <input
                      type="text"
                      value={exp.title}
                      placeholder="担任职位"
                      onChange={(e) => updateExperience(idx, { title: e.target.value })}
                      className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white sm:col-span-4"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateProfile((p) => ({
                          ...p,
                          experiences: experiences.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-300 hover:bg-red-500/20 sm:col-span-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <textarea
                      rows={2}
                      value={exp.summary}
                      placeholder="工作职责与成果概述"
                      onChange={(e) => updateExperience(idx, { summary: e.target.value })}
                      className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white sm:col-span-12"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
                <div>
                  <label className="text-[11.5px] text-white/55">教育背景（每行一条）</label>
                  <textarea
                    rows={2}
                    value={(profile.education || []).join('\n')}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        education: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] text-white/55">奖项与资格认证（每行一条）</label>
                  <textarea
                    rows={2}
                    value={(profile.awards || []).join('\n')}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        awards: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
              </div>
            </section>

            {/* 3. 接单工作室专属配置（首屏 3 组信任数字、跑马灯词条、服务报价包、询价档位） */}
            <section className="space-y-4 rounded-2xl border border-amber-400/25 bg-[#131210] p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[14px] font-bold text-amber-200">
                  3. 接单工作室专属文字模块（信任数字、跑马灯、服务包、预算与周期选项）
                </h2>
              </div>

              {/* 首屏 3 组信任指标 */}
              <div>
                <label className="block text-[11.5px] text-white/55">
                  首屏左侧 3 组信任指标（如：40+ 商业品牌全案交付）
                </label>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {studioStats.map((st, idx) => (
                    <div
                      key={idx}
                      className="flex gap-2 rounded-xl border border-white/10 bg-black/40 p-2.5"
                    >
                      <input
                        type="text"
                        value={st.value}
                        placeholder="数字"
                        onChange={(e) => {
                          const next = studioStats.map((item, i) =>
                            i === idx ? { ...item, value: e.target.value } : item
                          );
                          updateProfile((p) => ({ ...p, studioStats: next }));
                        }}
                        className="w-20 rounded border border-white/10 bg-black/50 px-2 py-1 text-xs font-bold text-amber-300"
                      />
                      <input
                        type="text"
                        value={st.label}
                        placeholder="说明标签"
                        onChange={(e) => {
                          const next = studioStats.map((item, i) =>
                            i === idx ? { ...item, label: e.target.value } : item
                          );
                          updateProfile((p) => ({ ...p, studioStats: next }));
                        }}
                        className="min-w-0 flex-1 rounded border border-white/10 bg-black/50 px-2 py-1 text-xs text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* 无缝滚动跑马灯词条 */}
              <div>
                <label className="text-[11.5px] text-white/55">
                  横向无缝滚动跑马灯词条（逗号或换行分隔）
                </label>
                <textarea
                  rows={2}
                  value={(
                    profile.marqueeItems || [
                      'CG PRODUCT FILM · 4K 60FPS',
                      'INTERACTIVE WEBGL LAUNCH',
                      'HOUDINI FLUID & SIMULATION',
                      'LUXURY PACKAGING 3D',
                    ]
                  ).join('，')}
                  onChange={(e) =>
                    updateProfile((p) => ({
                      ...p,
                      marqueeItems: e.target.value
                        .split(/[,，\n]/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                />
              </div>

              {/* 服务报价套餐列表 */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white/80">
                    可承接服务套餐卡片（PACKAGE 01..N）
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateProfile((p) => ({
                        ...p,
                        services: [
                          ...(p.services || []),
                          {
                            title: '新增服务模块名称',
                            deliverables: '具体交付内容说明',
                            timeline: '标准周期 2–4 周',
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-200 hover:bg-amber-400/30 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>新增服务套餐</span>
                  </button>
                </div>

                {services.map((srv, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-2.5 rounded-xl border border-white/10 bg-black/35 p-3 sm:grid-cols-12"
                  >
                    <input
                      type="text"
                      value={srv.title}
                      placeholder="套餐名称"
                      onChange={(e) => updateService(idx, { title: e.target.value })}
                      className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs font-semibold text-white sm:col-span-4"
                    />
                    <input
                      type="text"
                      value={srv.timeline}
                      placeholder="标准周期"
                      onChange={(e) => updateService(idx, { timeline: e.target.value })}
                      className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white sm:col-span-3"
                    />
                    <input
                      type="text"
                      value={srv.deliverables}
                      placeholder="交付清单"
                      onChange={(e) => updateService(idx, { deliverables: e.target.value })}
                      className="rounded-lg border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white sm:col-span-4"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateProfile((p) => ({
                          ...p,
                          services: services.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-300 sm:col-span-1 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* 询价表单预算档位与周期选项 */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[11.5px] text-white/55">
                    询价舱「预算区间」按钮选项（逗号分隔）
                  </label>
                  <input
                    type="text"
                    value={(
                      profile.budgetOptions || ['1w – 3w', '3w – 8w', '8w – 20w', '20w+ 年度框架']
                    ).join('，')}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        budgetOptions: e.target.value
                          .split(/[,，]/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11.5px] text-white/55">
                    询价舱「期望交付节点」按钮选项（逗号分隔）
                  </label>
                  <input
                    type="text"
                    value={(
                      profile.timelineOptions || [
                        '2周内急单',
                        '1个月内启动',
                        '下季度新品',
                        '档期灵活',
                      ]
                    ).join('，')}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        timelineOptions: e.target.value
                          .split(/[,，]/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-[13px] text-white outline-none"
                  />
                </div>
              </div>
            </section>

            {/* 4. 全站界面导航词、各板块主副标题与详情页小标题自定义（可选覆盖，留空使用默认中文文案） */}
            <section className="space-y-4 rounded-2xl border border-[#303030] bg-[#121214] p-5">
              <div>
                <h2 className="text-[14px] font-bold text-white">
                  4. 全站界面导航词、板块主副标题与详情页栏目标签（可选覆盖，支持改全英文或跨行业改名）
                </h2>
                <p className="mt-1 text-xs text-white/45">
                  留空自动采用对应皮肤默认文案；若交付给摄影师、独立开发者或海外英文客户，可在此修改任意固定栏目词
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {(
                  [
                    ['navHome', '顶部导航 1（首页）', '首页 / 展映首页'],
                    ['navWork', '顶部导航 2（作品）', '作品 / 代表案例'],
                    ['navServices', '顶部导航 3（接单服务）', '服务与周期'],
                    ['navAbout', '顶部导航 4（关于）', '关于我 / 关于导演'],
                    ['navTopCta', '顶部右侧主按钮文案', '在线简历 / 锁档期 / 询价'],
                    ['cockpitTitle', '浅色右卡标题', 'Verified Business Impact'],
                    ['cockpitHint', '浅色右卡角标提示', '点击指标看复盘'],
                    ['monitorLabel', '接单右屏监视器铭牌', 'DIRECTOR MONITOR · 4K RAW'],
                    ['worksEyebrow', '接单案例区英文眉题', 'Selected Commissions'],
                    ['worksTitle', '接单案例区主标题', '商业委托成片与互动全案'],
                    ['workArchiveSubtitle', '独立作品页副标题（接单版）', '涵盖硬件产品大片、虚拟空间零售...'],
                    ['servicesEyebrow', '服务套餐区英文眉题', 'Services & Deliverables'],
                    ['servicesTitle', '服务套餐区主标题', '可委托服务模块与交付标准'],
                    ['servicesSubtitle', '服务套餐区右侧说明', '支持从创意分镜到上线代码的全案承接...'],
                    ['serviceCardNote', '服务套餐卡底部备注', '含 2 轮分镜/动态细节精修'],
                    ['bookingEyebrow', '底部询价舱英文眉题', 'Book a Production Slot'],
                    ['bookingTitle', '底部询价舱主标题', '30 秒生成立项需求单，锁定近期制作档期'],
                    ['bookingSubtitle', '底部询价舱说明段落', '点选右侧合作模块与预算范围...'],
                    ['directContactTitle', '询价舱左下联系卡标题', '制片人 / 导演直联通道'],
                    ['bookingSubmitLabel', '询价舱底部生成按钮文案', '一键生成并复制项目询价单'],
                    ['detailRoleLabel', '详情页标签：角色', '本人承担角色'],
                    ['detailTeamLabel', '详情页标签：团队', '协作团队'],
                    ['detailDeliverablesLabel', '详情页标签：交付物', '核心交付物'],
                    ['detailClientLabel', '详情页标签：归属说明', '归属与公开说明'],
                    ['detailBgTitle', '详情页标题：背景模块', '项目背景与解决目标'],
                    ['detailConstraintsTitle', '详情页标题：约束框', '客观边界与约束'],
                    ['detailContribTitle', '详情页标题：贡献与决策', '个人核心工作与关键取舍决策'],
                    ['detailProcessTitle', '详情页标题：过程组图', '过程推演与方案演进'],
                    ['detailRelatedTitle', '详情页底部瀑布流标题', '更多代表作品'],
                  ] as Array<[keyof SiteUiCopy, string, string]>
                ).map(([key, label, placeholder]) => (
                  <div key={key}>
                    <label className="text-[11px] text-white/50">{label}</label>
                    <input
                      type="text"
                      value={uiCopy[key] || ''}
                      placeholder={placeholder}
                      onChange={(e) => updateUiCopy(key, e.target.value)}
                      className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[12.5px] text-white placeholder:text-white/25 outline-none focus:border-[#ff2a77]"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* ==================== 表二：项目案例 8 大模块全字段编辑与换图 ==================== */
          <div className="space-y-5">
            <section
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleBatchFiles(e.dataTransfer.files);
              }}
              onClick={() => batchInputRef.current?.click()}
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#ff2a77]/40 bg-[#ff2a77]/[0.04] px-6 py-7 text-center transition hover:border-[#ff2a77]/75 hover:bg-[#ff2a77]/[0.08]"
            >
              <input
                ref={batchInputRef}
                type="file"
                multiple
                accept="image/*,video/mp4,video/webm"
                onChange={(e) => handleBatchFiles(e.target.files)}
                className="hidden"
              />
              <UploadCloud className="h-7 w-7 text-[#ff2a77]" />
              <p className="mt-2 text-[14.5px] font-semibold text-white">
                点击或拖拽多张作品图片 / MP4 短视频到此，批量创建项目卡片
              </p>
              <p className="mt-0.5 text-xs text-white/45">
                每张卡片均可展开编辑全部 8 大深度复盘模块（指标/职责/团队/背景/约束/贡献/关键决策/过程图注/评语）
              </p>
            </section>

            {profile.projects.map((proj, idx) => {
              const isExpanded = Boolean(expandedProjectIds[proj.id]);
              const metrics: MetricItem[] = proj.metrics || [];
              const decisions: KeyDecisionItem[] = proj.keyDecisions || [];
              const processMedia: ProcessMediaItem[] = [
                ...(proj.processMedia || []),
                ...(proj.galleryUrls || []).map((u) => ({ url: u, caption: '项目细节展示' })),
              ];

              return (
                <div
                  key={proj.id}
                  className="rounded-2xl border border-[#303030] bg-[#121214] p-4 sm:p-5"
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* 左侧封面与视频替换 */}
                    <div className="lg:col-span-4">
                      <div
                        style={{ aspectRatio: proj.aspectRatio || '16 / 9' }}
                        className="relative max-h-[230px] overflow-hidden rounded-xl border border-white/10 bg-black"
                      >
                        {proj.videoUrl ? (
                          <video
                            src={proj.videoUrl}
                            poster={proj.posterUrl || undefined}
                            muted
                            loop
                            playsInline
                            onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                            onMouseLeave={(e) => e.currentTarget.pause()}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <img
                            src={proj.posterUrl}
                            alt={proj.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-[12px] font-medium text-white hover:bg-white/12">
                          <ImagePlus className="h-3.5 w-3.5 text-pink-300" />
                          <span>换封面图</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleReplaceCover(proj.id, e.target.files?.[0])}
                            className="hidden"
                          />
                        </label>

                        <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 text-[12px] font-medium text-white hover:bg-white/12">
                          <Film className="h-3.5 w-3.5 text-sky-300" />
                          <span>{proj.videoUrl ? '换视频' : '传视频'}</span>
                          <input
                            type="file"
                            accept="video/mp4,video/webm"
                            onChange={(e) => handleReplaceVideo(proj.id, e.target.files?.[0])}
                            className="hidden"
                          />
                        </label>

                        {proj.videoUrl && (
                          <button
                            type="button"
                            onClick={() => updateProject(proj.id, { videoUrl: undefined })}
                            className="w-full text-center text-[11px] text-white/45 hover:text-red-300 cursor-pointer"
                          >
                            移除视频（仅展示静态封面图）
                          </button>
                        )}
                      </div>
                    </div>

                    {/* 右侧基础必填字段 */}
                    <div className="space-y-3 lg:col-span-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-white/10 px-2 py-0.5 text-[12px] font-semibold">
                            #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => moveProject(idx, -1)}
                            disabled={idx === 0}
                            className="rounded border border-white/10 p-1 text-white/70 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveProject(idx, 1)}
                            disabled={idx === profile.projects.length - 1}
                            className="rounded border border-white/10 p-1 text-white/70 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>

                          <label className="ml-2 inline-flex items-center gap-1.5 text-xs text-amber-300 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(proj.featured)}
                              onChange={(e) =>
                                updateProject(proj.id, { featured: e.target.checked })
                              }
                              className="accent-amber-400"
                            />
                            <Star className="h-3.5 w-3.5 fill-current" />
                            <span>代表案例置顶</span>
                          </label>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleProjectExpand(proj.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white hover:bg-white/12 cursor-pointer"
                          >
                            <span>{isExpanded ? '收起深度复盘模块' : '展开全部 8 模块详情编辑'}</span>
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => deleteProject(proj.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-500/25 bg-red-500/10 px-2.5 py-1 text-[12px] text-red-300 hover:bg-red-500/20 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>删除</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                        <div className="sm:col-span-2">
                          <label className="text-[11px] text-white/45">项目标题</label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) => updateProject(proj.id, { title: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none focus:border-[#ff2a77]"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/45">分类标签</label>
                          <input
                            type="text"
                            value={proj.category}
                            onChange={(e) => updateProject(proj.id, { category: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/45">年份</label>
                          <input
                            type="text"
                            value={proj.year || ''}
                            onChange={(e) => updateProject(proj.id, { year: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] text-white/45">
                          一句话摘要 / 核心成果（模块①，同步展示在卡片副标题）
                        </label>
                        <input
                          type="text"
                          value={proj.tagline || ''}
                          onChange={(e) => updateProject(proj.id, { tagline: e.target.value })}
                          className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label className="text-[11px] text-white/45">本人承担角色（模块②）</label>
                          <input
                            type="text"
                            value={proj.role || ''}
                            onChange={(e) => updateProject(proj.id, { role: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="flex items-center gap-1 text-[11px] text-white/45">
                            <ExternalLink className="h-3 w-3" />
                            <span>线上成品链接（选填）</span>
                          </label>
                          <input
                            type="url"
                            value={proj.liveUrl || ''}
                            placeholder="https://..."
                            onChange={(e) =>
                              updateProject(proj.id, { liveUrl: e.target.value.trim() || undefined })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="flex items-center gap-1 text-[11px] text-white/45">
                            <Lock className="h-3 w-3 text-amber-400" />
                            <span>受限访问口令（选填）</span>
                          </label>
                          <input
                            type="text"
                            value={proj.accessPassword || ''}
                            placeholder="留空则公开访问"
                            onChange={(e) =>
                              updateProject(proj.id, {
                                accessPassword: e.target.value.trim() || undefined,
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ==================== 展开面板：详情页其余全部文字与图片模块 ==================== */}
                  {isExpanded && (
                    <div className="mt-5 space-y-5 border-t border-white/10 pt-5">
                      {/* 模块② 其余信息字段 */}
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <label className="text-[11px] text-white/45">协作团队署名（模块②）</label>
                          <input
                            type="text"
                            value={proj.team || ''}
                            onChange={(e) => updateProject(proj.id, { team: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/45">核心交付物清单（模块②）</label>
                          <input
                            type="text"
                            value={proj.deliverables || ''}
                            onChange={(e) =>
                              updateProject(proj.id, { deliverables: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/45">归属品牌与脱敏说明（模块②）</label>
                          <input
                            type="text"
                            value={proj.clientOrBrand || ''}
                            onChange={(e) =>
                              updateProject(proj.id, { clientOrBrand: e.target.value })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-[13px] text-white outline-none"
                          />
                        </div>
                      </div>

                      {/* 模块⑦ 量化成果指标（同时驱动浅色首屏核心战绩舱！） */}
                      <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white/85">
                            模块⑦：量化成果指标卡（如 `+34%` / `首屏加购转化率`，同步提取到浅色首屏战绩舱）
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateProject(proj.id, {
                                metrics: [...metrics, { value: '+30%', label: '核心业务指标提升' }],
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs text-white hover:bg-white/20 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                            <span>添加指标</span>
                          </button>
                        </div>

                        {metrics.length > 0 && (
                          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {metrics.map((m, mIdx) => (
                              <div key={mIdx} className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={m.value}
                                  placeholder="数值如 +38%"
                                  onChange={(e) => {
                                    const next = metrics.map((it, i) =>
                                      i === mIdx ? { ...it, value: e.target.value } : it
                                    );
                                    updateProject(proj.id, { metrics: next });
                                  }}
                                  className="w-28 rounded-lg border border-white/12 bg-black/50 px-2.5 py-1.5 text-xs font-bold text-pink-300"
                                />
                                <input
                                  type="text"
                                  value={m.label}
                                  placeholder="指标口径说明"
                                  onChange={(e) => {
                                    const next = metrics.map((it, i) =>
                                      i === mIdx ? { ...it, label: e.target.value } : it
                                    );
                                    updateProject(proj.id, { metrics: next });
                                  }}
                                  className="min-w-0 flex-1 rounded-lg border border-white/12 bg-black/50 px-2.5 py-1.5 text-xs text-white"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateProject(proj.id, {
                                      metrics: metrics.filter((_, i) => i !== mIdx),
                                    })
                                  }
                                  className="p-1 text-white/40 hover:text-red-400 cursor-pointer"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* 模块④ 背景目标与约束 + 模块⑤ 个人贡献 */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label className="text-[11px] text-white/45">
                            模块④：项目背景与解决目标
                          </label>
                          <textarea
                            rows={4}
                            value={proj.background || ''}
                            onChange={(e) => updateProject(proj.id, { background: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/45">
                            模块④：客观边界与约束（每行一条）
                          </label>
                          <textarea
                            rows={4}
                            value={(proj.constraints || []).join('\n')}
                            onChange={(e) =>
                              updateProject(proj.id, {
                                constraints: e.target.value
                                  .split('\n')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/45">
                            模块⑤：个人核心工作条目（每行一条）
                          </label>
                          <textarea
                            rows={4}
                            value={(proj.contributions || []).join('\n')}
                            onChange={(e) =>
                              updateProject(proj.id, {
                                contributions: e.target.value
                                  .split('\n')
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-2 text-xs text-white outline-none"
                          />
                        </div>
                      </div>

                      {/* 模块⑤ 关键决策卡片增删改 */}
                      <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white/85">
                            模块⑤：关键设计 / 业务取舍决策卡片（Key Decisions）
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateProject(proj.id, {
                                keyDecisions: [
                                  ...decisions,
                                  {
                                    title: '关键取舍标题',
                                    detail: '说明为什么放弃 A 选 B，以及最终验证结果...',
                                  },
                                ],
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs text-white hover:bg-white/20 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                            <span>添加关键决策</span>
                          </button>
                        </div>

                        {decisions.length > 0 && (
                          <div className="mt-3 space-y-2.5">
                            {decisions.map((kd, kIdx) => (
                              <div
                                key={kIdx}
                                className="flex flex-col gap-2 rounded-lg border border-white/10 bg-black/40 p-3"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <input
                                    type="text"
                                    value={kd.title}
                                    placeholder="决策标题"
                                    onChange={(e) => {
                                      const next = decisions.map((it, i) =>
                                        i === kIdx ? { ...it, title: e.target.value } : it
                                      );
                                      updateProject(proj.id, { keyDecisions: next });
                                    }}
                                    className="flex-1 rounded border border-white/10 bg-black/50 px-2.5 py-1 text-xs font-bold text-white"
                                  />
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateProject(proj.id, {
                                        keyDecisions: decisions.filter((_, i) => i !== kIdx),
                                      })
                                    }
                                    className="text-xs text-red-300 hover:underline cursor-pointer"
                                  >
                                    删除
                                  </button>
                                </div>
                                <textarea
                                  rows={2}
                                  value={kd.detail}
                                  placeholder="决策原因与结果说明"
                                  onChange={(e) => {
                                    const next = decisions.map((it, i) =>
                                      i === kIdx ? { ...it, detail: e.target.value } : it
                                    );
                                    updateProject(proj.id, { keyDecisions: next });
                                  }}
                                  className="w-full rounded border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* 模块⑥ 过程推演组图与每张图注说明编辑 */}
                      <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white/85">
                            模块⑥：过程推演组图与图注说明（共 {processMedia.length} 张）
                          </span>
                          <label className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs text-white hover:bg-white/20">
                            <Plus className="h-3 w-3" />
                            <span>上传过程图片</span>
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={(e) => handleAppendProcessMedia(proj, e.target.files)}
                              className="hidden"
                            />
                          </label>
                        </div>

                        {processMedia.length > 0 && (
                          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {processMedia.map((pm, pIdx) => (
                              <div
                                key={pIdx}
                                className="flex items-center gap-3 rounded-lg border border-white/10 bg-black/40 p-2.5"
                              >
                                <img
                                  src={pm.url}
                                  alt=""
                                  referrerPolicy="no-referrer"
                                  className="h-14 w-20 shrink-0 rounded object-cover"
                                />
                                <input
                                  type="text"
                                  value={pm.caption}
                                  placeholder="输入该过程图的说明文字..."
                                  onChange={(e) => {
                                    const next = processMedia.map((it, i) =>
                                      i === pIdx ? { ...it, caption: e.target.value } : it
                                    );
                                    updateProject(proj.id, { processMedia: next, galleryUrls: [] });
                                  }}
                                  className="min-w-0 flex-1 rounded border border-white/10 bg-black/50 px-2.5 py-1.5 text-xs text-white"
                                />
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateProject(proj.id, {
                                      processMedia: processMedia.filter((_, i) => i !== pIdx),
                                      galleryUrls: [],
                                    })
                                  }
                                  className="p-1 text-white/40 hover:text-red-400 cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* 模块⑦ 反馈评语与技能标签 */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="text-[11px] text-white/45">
                            模块⑦：客户反馈 / 发表或获奖评语（选填）
                          </label>
                          <input
                            type="text"
                            value={proj.feedback || ''}
                            onChange={(e) => updateProject(proj.id, { feedback: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-white/45">
                            技能与工具标签（逗号分隔）
                          </label>
                          <input
                            type="text"
                            value={(proj.tags || []).join('，')}
                            onChange={(e) =>
                              updateProject(proj.id, {
                                tags: e.target.value
                                  .split(/[,，]/)
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-black/40 px-3 py-1.5 text-xs text-white outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};
