export type CardButtonType = 'copy' | 'crown';
export type ClientGoalType = 'job' | 'freelance' | 'showcase' | 'motionsites-clone';
export type ThemeTone = 'motion-dark' | 'editorial-light';

export interface KeyDecisionItem {
  title: string;      // 决策点标题
  detail: string;     // 为什么这么取舍及带来的影响
}

export interface ProcessMediaItem {
  url: string;
  caption: string;
}

export interface MetricItem {
  value: string;      // 如 "+38.4%"、"1.2s"、"120w+"
  label: string;      // 如 "首屏试驾转化率提升"
}

export interface ExperienceItem {
  period: string;
  company: string;
  title: string;
  summary: string;
}

export interface ServiceScopeItem {
  title: string;
  deliverables: string;
  timeline: string;
}

export interface SiteUiCopy {
  navHome?: string;
  navWork?: string;
  navServices?: string;
  navAbout?: string;
  navTopCta?: string;
  cockpitTitle?: string;
  cockpitHint?: string;
  monitorLabel?: string;
  worksEyebrow?: string;
  worksTitle?: string;
  workArchiveSubtitle?: string;
  servicesEyebrow?: string;
  servicesTitle?: string;
  servicesSubtitle?: string;
  serviceCardNote?: string;
  bookingEyebrow?: string;
  bookingTitle?: string;
  bookingSubtitle?: string;
  directContactTitle?: string;
  bookingSubmitLabel?: string;
  detailRoleLabel?: string;
  detailTeamLabel?: string;
  detailDeliverablesLabel?: string;
  detailClientLabel?: string;
  detailBgTitle?: string;
  detailConstraintsTitle?: string;
  detailContribTitle?: string;
  detailProcessTitle?: string;
  detailRelatedTitle?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline?: string;         // 模块①：一句话讲清这是什么项目/核心成果
  category: string;
  filterTags?: string[];
  year?: string;
  clientOrBrand?: string;   // 模块②：品牌方或脱敏说明（如“某头部新势力车企（已脱敏）”）
  aspectRatio: string;
  posterUrl: string;
  videoUrl?: string;
  buttonType?: CardButtonType;
  likes?: number;
  promptText?: string;
  featured?: boolean;       // 是否在「首页精选作品」展示（建议 2~4 个）
  liveUrl?: string;         // 模块⑦：可公开的线上访问链接
  role?: string;            // 模块②：客户本人承担的具体职责
  team?: string;            // 模块②：团队协作署名
  deliverables?: string;    // 模块②：最终交付物清单
  background?: string;      // 模块④：背景与目标（当时要解决什么问题）
  constraints?: string[];   // 模块④：客观约束条件
  contributions?: string[]; // 模块⑤：个人亲自完成的核心工作
  keyDecisions?: KeyDecisionItem[]; // 模块⑤：影响最终结果的关键判断与取舍
  processMedia?: ProcessMediaItem[]; // 模块⑥：过程材料（分镜/原型/迭代对照图+说明）
  galleryUrls?: string[];   // 兼容附加组图
  metrics?: MetricItem[];   // 模块⑦：量化成果数据（有依据时展示）
  feedback?: string;        // 模块⑦：合作方反馈、发表或获奖记录
  summary?: string;
  highlights?: string[];
  tags?: string[];
  accessPassword?: string;  // 可选：受限分享案例口令
}

export interface ClientProfile {
  clientSlug: string;
  templateLabel?: string;   // 演示切换栏显示的样板名
  goalType?: ClientGoalType;// 求职型 job | 接单型 freelance | 创作展示型 showcase | 原站复刻
  theme?: ThemeTone;        // motion-dark (暗黑动效) | editorial-light (白底杂志)
  name: string;
  logoUrl?: string;
  roleTitle?: string;       // 职业方向 / 目标岗位
  badge?: string;
  heroTitle: string;
  heroTitleLine2?: string;
  heroSubtitle: string;     // 首屏一句话定位介绍
  ctaText?: string;         // 首屏主行动按钮文案
  secondaryCtaText?: string;
  showPromoBanner?: boolean;
  availability?: string;
  location?: string;
  bio?: string;             // 关于我：个人简短自述
  strengths?: string[];     // 关于我：核心擅长工作
  experiences?: ExperienceItem[]; // 关于我/在线简历：工作与项目履历
  education?: string[];     // 在线简历：教育背景
  awards?: string[];        // 在线简历：奖项或发表记录
  services?: ServiceScopeItem[]; // 联系合作页：可承接服务范围与交付物
  studioStats?: MetricItem[];    // 接单工作室首屏 3 组信任数字（如 40+ 全案交付）
  marqueeItems?: string[];       // 接单工作室无缝滚动跑马灯词条
  budgetOptions?: string[];      // 询价表单预算档位选项
  timelineOptions?: string[];    // 询价表单周期档位选项
  uiCopy?: SiteUiCopy;           // 全站导航词、板块标题、详情页小标题自定义覆盖
  wechat?: string;
  phone?: string;
  email?: string;
  socialLinks?: Array<{ label: string; url: string }>;
  resumeUrl?: string;
  categories: string[];
  projects: ProjectItem[];
}

export interface PortfolioStore {
  defaultClient: string;
  portfolios: Record<string, ClientProfile>;
}
