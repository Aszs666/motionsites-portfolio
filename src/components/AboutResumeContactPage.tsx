import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Printer,
  Send,
  Sparkles,
} from 'lucide-react';
import type { ClientProfile } from '../types';

interface AboutResumeContactPageProps {
  profile: ClientProfile;
  subView?: 'about' | 'resume' | 'contact';
  onChangeSubView: (view: 'about' | 'resume' | 'contact') => void;
}

/**
 * 严格按方案「二.4 关于我、简历与联系」构建：
 * - /about：个人简介、擅长方向、经历摘要、公开联系方式与 PDF 简历入口
 * - /resume（可选独立分享网址）：面向 HR 单独打开或一键打印导出 PDF 的在线完整履历页
 * - /contact（接单型客户启用）：明确可承接服务范围、交付物周期与交互式项目需求咨询表单
 */
export const AboutResumeContactPage: React.FC<AboutResumeContactPageProps> = ({
  profile,
  subView = 'about',
  onChangeSubView,
}) => {
  const isLight = profile.theme === 'editorial-light';
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [inquiryService, setInquiryService] = useState(
    profile.services?.[0]?.title || '定制设计与开发合作'
  );
  const [inquiryBudget, setInquiryBudget] = useState('3w – 8w');
  const [inquiryNote, setInquiryNote] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const copyVal = (val: string, key: string) => {
    navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadOrPrintResume = () => {
    if (profile.resumeUrl) {
      window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onChangeSubView('resume');
    setTimeout(() => window.print(), 180);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `【项目合作咨询 - 来自个人官网】\n意向服务：${inquiryService}\n预算区间：${inquiryBudget}\n需求简述：${inquiryNote || '希望进一步沟通档期与合作细节'}`;
    navigator.clipboard.writeText(text).catch(() => {});
    setInquirySubmitted(true);
    setTimeout(() => setInquirySubmitted(false), 4000);
  };

  return (
    <div className="mx-auto max-w-4xl pb-24 pt-6">
      {/* 顶部子视图切换胶囊（关于我 / 在线完整简历 / 合作委托） */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div
          className={`inline-flex rounded-full border p-1 ${
            isLight ? 'border-zinc-200 bg-zinc-100' : 'border-white/10 bg-[#121317]'
          }`}
        >
          <button
            type="button"
            onClick={() => onChangeSubView('about')}
            className={`rounded-full px-5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
              subView === 'about'
                ? isLight
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'pill-item-active'
                : isLight
                ? 'text-zinc-600 hover:text-zinc-950'
                : 'text-white/65 hover:text-white'
            }`}
          >
            关于我
          </button>

          <button
            type="button"
            onClick={() => onChangeSubView('resume')}
            className={`rounded-full px-5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
              subView === 'resume'
                ? isLight
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'pill-item-active'
                : isLight
                ? 'text-zinc-600 hover:text-zinc-950'
                : 'text-white/65 hover:text-white'
            }`}
          >
            在线简历
          </button>

          {(profile.goalType === 'freelance' || (profile.services && profile.services.length > 0)) && (
            <button
              type="button"
              onClick={() => onChangeSubView('contact')}
              className={`rounded-full px-5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                subView === 'contact'
                  ? isLight
                    ? 'bg-white text-zinc-950 shadow-xs'
                    : 'pill-item-active'
                  : isLight
                  ? 'text-zinc-600 hover:text-zinc-950'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              服务范围与合作咨询
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleDownloadOrPrintResume}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold cursor-pointer ${
            isLight ? 'bg-zinc-900 text-white hover:bg-zinc-800' : 'glossy-white-pill border-t border-white'
          }`}
        >
          {profile.resumeUrl ? <Download className="h-4 w-4" /> : <Printer className="h-4 w-4" />}
          <span>{profile.resumeUrl ? '下载 PDF 简历' : '导出 / 打印 PDF 简历'}</span>
        </button>
      </div>

      {/* 子视图 A：在线完整简历（支持单独把 /resume 链接发给招聘方，或直接打印成 A4 PDF） */}
      {subView === 'resume' ? (
        <section
          className={`rounded-3xl border p-6 sm:p-10 ${
            isLight
              ? 'border-zinc-200 bg-white text-zinc-900 shadow-xs'
              : 'border-white/10 bg-[#121318] text-white'
          }`}
        >
          <div className="flex flex-col justify-between gap-4 border-b border-current/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">{profile.name}</h1>
              <p className={`mt-1.5 text-[15px] font-medium ${isLight ? 'text-zinc-600' : 'text-[#ff6b9d]'}`}>
                {profile.roleTitle || profile.badge}
              </p>
              {profile.location && (
                <p className={`mt-1 inline-flex items-center gap-1 text-xs ${isLight ? 'text-zinc-500' : 'text-white/50'}`}>
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{profile.location}</span>
                  {profile.availability && <span>· {profile.availability}</span>}
                </p>
              )}
            </div>

            <div className={`space-y-1 text-sm ${isLight ? 'text-zinc-600' : 'text-white/75'}`}>
              {profile.wechat && <div>微信：{profile.wechat}</div>}
              {profile.email && <div>邮箱：{profile.email}</div>}
            </div>
          </div>

          {profile.bio && (
            <div className="mt-6">
              <h2 className="text-xs font-bold uppercase tracking-wider opacity-50">个人概述</h2>
              <p className="mt-2 text-[14px] leading-relaxed opacity-85">{profile.bio}</p>
            </div>
          )}

          {profile.experiences && profile.experiences.length > 0 && (
            <div className="mt-8">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-50">
                <Briefcase className="h-3.5 w-3.5" />
                <span>工作与核心经历</span>
              </h2>
              <div className="mt-4 space-y-5">
                {profile.experiences.map((exp, idx) => (
                  <div key={idx} className="border-l-2 border-[#ff2a77]/60 pl-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-bold">
                        {exp.company} · {exp.title}
                      </h3>
                      <span className="text-xs opacity-55">{exp.period}</span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed opacity-80">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {profile.strengths && profile.strengths.length > 0 && (
            <div className="mt-8">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-50">
                <Sparkles className="h-3.5 w-3.5" />
                <span>专业能力与方法论</span>
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {profile.strengths.map((s, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border px-3.5 py-2.5 text-[13px] ${
                      isLight ? 'border-zinc-200 bg-zinc-50' : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {profile.education && profile.education.length > 0 && (
              <div>
                <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-50">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>教育背景</span>
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-[13.5px] opacity-85">
                  {profile.education.map((ed, idx) => (
                    <li key={idx}>{ed}</li>
                  ))}
                </ul>
              </div>
            )}

            {profile.awards && profile.awards.length > 0 && (
              <div>
                <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider opacity-50">
                  <Award className="h-3.5 w-3.5" />
                  <span>奖项与认证</span>
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-[13.5px] opacity-85">
                  {profile.awards.map((aw, idx) => (
                    <li key={idx}>{aw}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      ) : subView === 'contact' ? (
        /* 子视图 B：接单型客户专属「服务范围与项目咨询表单页」 */
        <div className="space-y-8">
          {profile.services && profile.services.length > 0 && (
            <section>
              <h2 className={`mb-4 text-xl font-bold ${isLight ? 'text-zinc-950' : 'text-white'}`}>
                可承接服务范围与标准交付物
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {profile.services.map((srv, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-5 ${
                      isLight ? 'border-zinc-200 bg-white' : 'border-white/10 bg-[#121318]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#ff2a77]">0{idx + 1}</div>
                    <h3 className={`mt-1.5 text-[16px] font-bold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                      {srv.title}
                    </h3>
                    <p className={`mt-2 text-[13px] leading-relaxed ${isLight ? 'text-zinc-600' : 'text-white/65'}`}>
                      {srv.deliverables}
                    </p>
                    <div className={`mt-4 border-t pt-3 text-xs font-medium ${isLight ? 'border-zinc-100 text-zinc-500' : 'border-white/10 text-white/45'}`}>
                      {srv.timeline}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section
            className={`rounded-3xl border p-6 sm:p-8 ${
              isLight ? 'border-zinc-200 bg-white' : 'border-white/10 bg-[#121318]'
            }`}
          >
            <h2 className={`text-xl font-bold ${isLight ? 'text-zinc-950' : 'text-white'}`}>
              发起项目委托咨询
            </h2>
            <p className={`mt-1 text-sm ${isLight ? 'text-zinc-500' : 'text-white/55'}`}>
              填写核心诉求后一键生成结构化需求单并复制，可直接粘贴至微信或邮件快速沟通档期
            </p>

            <form onSubmit={handleInquirySubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-medium opacity-65">合作项目类型</label>
                  <select
                    value={inquiryService}
                    onChange={(e) => setInquiryService(e.target.value)}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                      isLight
                        ? 'border-zinc-300 bg-zinc-50 text-zinc-900'
                        : 'border-white/15 bg-black/50 text-white'
                    }`}
                  >
                    {(profile.services || []).map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="定制全案 / 其他合作">定制全案 / 其他合作</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium opacity-65">预计预算范围 (RMB)</label>
                  <select
                    value={inquiryBudget}
                    onChange={(e) => setInquiryBudget(e.target.value)}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                      isLight
                        ? 'border-zinc-300 bg-zinc-50 text-zinc-900'
                        : 'border-white/15 bg-black/50 text-white'
                    }`}
                  >
                    <option value="1w – 3w">1w – 3w</option>
                    <option value="3w – 8w">3w – 8w</option>
                    <option value="8w – 20w">8w – 20w</option>
                    <option value="20w+ 长期框架">20w+ 长期框架</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium opacity-65">项目背景与期望上线时间</label>
                <textarea
                  rows={3}
                  value={inquiryNote}
                  onChange={(e) => setInquiryNote(e.target.value)}
                  placeholder="简要说明产品形态、期望交付时间或参考风格..."
                  className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                    isLight
                      ? 'border-zinc-300 bg-zinc-50 text-zinc-900'
                      : 'border-white/15 bg-black/50 text-white'
                  }`}
                />
              </div>

              <button
                type="submit"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold cursor-pointer ${
                  isLight ? 'bg-zinc-900 text-white' : 'glossy-white-pill border-t border-white'
                }`}
              >
                {inquirySubmitted ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>已复制咨询单！请直接添加下方微信粘贴发送</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>生成并复制项目咨询单</span>
                  </>
                )}
              </button>
            </form>
          </section>
        </div>
      ) : (
        /* 子视图 C：标准版「关于我 /about」 */
        <div className="space-y-8">
          <section
            className={`rounded-3xl border p-6 sm:p-8 ${
              isLight ? 'border-zinc-200 bg-white shadow-2xs' : 'border-white/10 bg-[#121318]'
            }`}
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              {profile.availability && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {profile.availability}
                </span>
              )}
              {profile.location && (
                <span className={isLight ? 'text-zinc-500' : 'text-white/50'}>
                  {profile.location}
                </span>
              )}
            </div>

            <h1 className={`mt-3 text-3xl font-extrabold ${isLight ? 'text-zinc-950' : 'text-white'}`}>
              {profile.name}
            </h1>
            <p className={`mt-1 text-[15px] font-medium ${isLight ? 'text-zinc-600' : 'text-[#ff6b9d]'}`}>
              {profile.roleTitle || profile.badge}
            </p>

            <p
              className={`mt-5 text-[15px] leading-[1.85] ${
                isLight ? 'text-zinc-700' : 'text-[#c8c9d4]'
              }`}
            >
              {profile.bio || profile.heroSubtitle}
            </p>

            {profile.strengths && profile.strengths.length > 0 && (
              <div className="mt-6 border-t border-current/10 pt-6">
                <h2 className="text-xs font-bold uppercase tracking-wider opacity-45">
                  擅长方向与核心工作
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {profile.strengths.map((s, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border px-4 py-3 text-[13.5px] font-medium ${
                        isLight
                          ? 'border-zinc-200 bg-zinc-50 text-zinc-800'
                          : 'border-white/[0.07] bg-white/[0.025] text-white/85'
                      }`}
                    >
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 履历摘要 */}
          {profile.experiences && profile.experiences.length > 0 && (
            <section
              className={`rounded-3xl border p-6 sm:p-8 ${
                isLight ? 'border-zinc-200 bg-white' : 'border-white/10 bg-[#121318]'
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className={`text-lg font-bold ${isLight ? 'text-zinc-950' : 'text-white'}`}>
                  相关经历摘要
                </h2>
                <button
                  type="button"
                  onClick={() => onChangeSubView('resume')}
                  className="text-xs font-semibold text-[#ff2a77] hover:underline cursor-pointer"
                >
                  查看完整在线简历 →
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {profile.experiences.map((exp, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-4 sm:p-5 ${
                      isLight ? 'border-zinc-100 bg-zinc-50/70' : 'border-white/[0.06] bg-black/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className={`text-[15px] font-bold ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                        {exp.company} · {exp.title}
                      </div>
                      <span className={`text-xs ${isLight ? 'text-zinc-500' : 'text-white/45'}`}>
                        {exp.period}
                      </span>
                    </div>
                    <p className={`mt-2 text-[13.5px] leading-relaxed ${isLight ? 'text-zinc-600' : 'text-white/70'}`}>
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 公开联系方式卡片 */}
          <section
            className={`rounded-3xl border p-6 sm:p-8 ${
              isLight ? 'border-zinc-200 bg-white' : 'border-white/10 bg-[#121318]'
            }`}
          >
            <h2 className={`text-lg font-bold ${isLight ? 'text-zinc-950' : 'text-white'}`}>
              公开联系方式
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {profile.wechat && (
                <div
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 ${
                    isLight ? 'border-zinc-200 bg-zinc-50' : 'border-white/10 bg-black/30'
                  }`}
                >
                  <div>
                    <div className="text-xs opacity-50">微信 WeChat</div>
                    <div className="mt-0.5 text-sm font-bold">{profile.wechat}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyVal(profile.wechat!, 'wx')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      isLight ? 'bg-zinc-900 text-white' : 'bg-white text-black'
                    }`}
                  >
                    {copiedKey === 'wx' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedKey === 'wx' ? '已复制' : '复制微信'}</span>
                  </button>
                </div>
              )}

              {profile.email && (
                <div
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 ${
                    isLight ? 'border-zinc-200 bg-zinc-50' : 'border-white/10 bg-black/30'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="text-xs opacity-50">电子邮箱 Email</div>
                    <div className="mt-0.5 truncate text-sm font-bold">{profile.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyVal(profile.email!, 'mail')}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
                      isLight
                        ? 'border-zinc-300 bg-white text-zinc-900'
                        : 'border-white/15 bg-white/10 text-white'
                    }`}
                  >
                    {copiedKey === 'mail' ? <Check className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
                    <span>{copiedKey === 'mail' ? '已复制' : '复制邮箱'}</span>
                  </button>
                </div>
              )}
            </div>

            {profile.socialLinks && profile.socialLinks.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {profile.socialLinks.map((sl) => (
                  <a
                    key={sl.label}
                    href={sl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium ${
                      isLight
                        ? 'border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                        : 'border-white/12 text-white/75 hover:bg-white/10'
                    }`}
                  >
                    <span>{sl.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
