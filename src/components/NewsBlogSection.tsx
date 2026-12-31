import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowRight,
  Check,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Newspaper,
  Play,
  Share2,
} from 'lucide-react';
import {PageHeaderBanner} from './PageHeaderBanner';
import {useLanguage} from '../i18n/LanguageContext';
import {
  getNewsBlogPosts,
  type NewsCategoryType,
  type ResolvedNewsBlogPost,
} from '../data/newsBlog';

interface NewsBlogSectionProps {
  onNavigateHome: () => void;
  onRequestDemo: (preselectedSolution?: string) => void;
}

function resolveInitialPostId(posts: ResolvedNewsBlogPost[]): string {
  const pathSlug = window.location.pathname.replace(/^\/blog\//, '').replace(/\/+$/, '');
  const hashSlug = window.location.hash.replace(/^#/, '');
  const candidate = hashSlug || pathSlug;
  if (candidate) {
    const matched = posts.find((p) => p.slug === candidate || p.id === candidate);
    if (matched) return matched.id;
  }
  return posts[0]?.id ?? '';
}

export function NewsBlogSection({onNavigateHome, onRequestDemo}: NewsBlogSectionProps) {
  const {lang, isRtl} = useLanguage();
  const posts = useMemo(() => getNewsBlogPosts(lang), [lang]);

  const [categoryFilter, setCategoryFilter] = useState<'all' | NewsCategoryType>('all');
  const [selectedPostId, setSelectedPostId] = useState<string>(() => resolveInitialPostId(posts));
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const arrowDirClass = isRtl ? 'rotate-180' : '';

  const filteredPosts = useMemo(() => {
    if (categoryFilter === 'all') return posts;
    return posts.filter((post) => post.categoryType === categoryFilter);
  }, [posts, categoryFilter]);

  const activePost: ResolvedNewsBlogPost | null =
    filteredPosts.find((p) => p.id === selectedPostId) ?? filteredPosts[0] ?? null;

  // Apply article-specific SEO title/meta when viewing a dedicated blog article
  useEffect(() => {
    if (!activePost?.seoTitle) return;
    document.title = activePost.seoTitle;
    if (activePost.seoDescription) {
      const descTag = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (descTag) descTag.setAttribute('content', activePost.seoDescription);
    }
    if (activePost.seoKeywords) {
      const kwTag = document.head.querySelector<HTMLMetaElement>('meta[name="keywords"]');
      if (kwTag) kwTag.setAttribute('content', activePost.seoKeywords);
    }
  }, [activePost]);

  const handleSelectPost = (postId: string) => {
    setSelectedPostId(postId);
    setShowPdfPreview(false);
  };

  const handleCopyShareLink = async (post: ResolvedNewsBlogPost) => {
    const shareUrl =
      post.categoryType === 'blog'
        ? `${window.location.origin}/blog/${post.slug}`
        : `${window.location.origin}/news-blog#${post.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(post.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === post.id ? null : prev)), 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const filterTabs: {id: 'all' | NewsCategoryType; label: string; count: number}[] = [
    {id: 'all', label: isRtl ? 'جميع المنشورات' : 'All Updates', count: posts.length},
    {
      id: 'blog',
      label: isRtl ? 'المدونة والمقالات التقنية' : 'Insights & Blog',
      count: posts.filter((p) => p.categoryType === 'blog').length,
    },
    {
      id: 'news',
      label: isRtl ? 'أخبار الشركة والشراكات' : 'Company News',
      count: posts.filter((p) => p.categoryType === 'news').length,
    },
  ];

  const selectorGridCols =
    filteredPosts.length === 2 || filteredPosts.length === 4
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel={isRtl ? 'الأخبار والمدونة' : 'News & Blog'}
        eyebrow={
          isRtl
            ? 'أخبار الشركة والشراكات والمقالات التقنية · مصر والشرق الأوسط'
            : 'Company Announcements, Partnerships & AI ROI Insights · Egypt & MEA'
        }
        title={
          isRtl
            ? 'أخبار GSD Technologies ومدونة الذكاء الاصطناعي للمؤسسات'
            : 'GSD Technologies News & Enterprise AI Insights Blog'
        }
        description={
          isRtl
            ? 'تابع أحدث مقالات العائد المالي لأتمتة المستندات (GSD DocAI)، والشراكات الاستراتيجية، ورؤى تحليلات الفيديو بالذكاء الاصطناعي والسلامة المهنية في مصر والمنطقة.'
            : 'Explore executive ROI studies on GSD DocAI document automation, strategic regional partnerships, and engineering insights on AI Video Analytics and Industrial HSE.'
        }
        onNavigateHome={onNavigateHome}
        onRequestDemo={() => onRequestDemo()}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Compact Filter Bar */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-[#0B34D6]">
              {isRtl ? 'غرفة الأخبار والمدونة' : 'Newsroom & Editorial'}
            </p>
            <h2 className="mt-0.5 font-display text-xl font-bold tracking-tight text-[#040B29] sm:text-2xl">
              {isRtl ? 'أحدث الإعلانات والمقالات' : 'Latest Announcements & Articles'}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={isRtl ? 'تصنيف الأخبار والمدونة' : 'Filter news and blog posts'}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {filterTabs.map((tab) => {
              const isActive = categoryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-white font-semibold text-[#040B29] shadow-xs'
                      : 'text-slate-600 hover:text-[#040B29]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[11px] tabular-nums text-slate-400">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Multi-Post Selector Strip (fills full width without orphan column) */}
        {filteredPosts.length > 1 && (
          <div className={`mt-5 grid gap-3.5 ${selectorGridCols}`}>
            {filteredPosts.map((post) => {
              const isCurrent = activePost?.id === post.id;
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => handleSelectPost(post.id)}
                  className={`group flex items-center gap-4 rounded-xl border p-3.5 text-start transition-colors ${
                    isCurrent
                      ? 'border-[#0B34D6] bg-white ring-1 ring-[#0B34D6]/15'
                      : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border border-slate-200 ${
                      post.imageFit === 'contain'
                        ? 'bg-white'
                        : post.imageFit === 'contain-dark'
                          ? 'bg-[#040B29]'
                          : 'bg-slate-100'
                    }`}
                  >
                    <img
                      src={post.imageSrc}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full ${
                        post.imageFit === 'contain' || post.imageFit === 'contain-dark'
                          ? 'object-contain p-0.5'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#0B34D6]">
                      <span className="truncate">{post.categoryLabel}</span>
                      {post.videoSrc && (
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#0B34D6]">
                          <Play className="h-3 w-3 fill-current" />
                          <span>{isRtl ? 'فيديو' : 'Video'}</span>
                        </span>
                      )}
                      {post.attachmentPdf && (
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-500">
                          <FileText className="h-3 w-3 text-[#0B34D6]" />
                          <span>PDF</span>
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 line-clamp-2 font-display text-sm font-bold leading-snug text-[#040B29] group-hover:text-[#0B34D6]">
                      {post.title}
                    </h3>
                    <div className="mt-1 text-[11px] text-slate-500">
                      {post.dateLabel} · {post.readTime}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Article or Empty Category State */}
        {!activePost ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
            <Newspaper className="h-9 w-9 text-slate-400" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#040B29]">
              {isRtl ? 'مقالات تقنية جديدة قريباً' : 'Technical Blog Articles Coming Soon'}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              {isRtl
                ? 'يعمل فريقنا الهندسي في القاهرة حالياً على إعداد مقالات متخصصة. يمكنك استعراض جميع المنشورات الآن.'
                : 'Our Cairo engineering team is preparing new technical articles. Switch to All Updates to browse published insights.'}
            </p>
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0B34D6] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#06249E]"
            >
              <span>{isRtl ? 'عرض جميع المنشورات' : 'View All Updates'}</span>
            </button>
          </div>
        ) : (
          <article
            id={activePost.slug}
            className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            {/* 1. Balanced Editorial Hero Split (Zero Dead Space) */}
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-[#0B34D6]">{activePost.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePost.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePost.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePost.readTime}</span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-[#040B29] sm:text-3xl [text-wrap:balance]">
                    {activePost.title}
                  </h2>

                  <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-700">
                    {activePost.introParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 text-xs text-slate-500">
                  <span className="font-semibold text-[#040B29]">{activePost.sectorsLabel}:</span>
                  <span>{activePost.sectors.join(' · ')}</span>
                </div>
              </div>

              <div
                className={`flex flex-col border-t border-slate-200 lg:col-span-5 lg:border-s lg:border-t-0 ${
                  activePost.imageFit === 'contain' ? 'bg-slate-50' : 'bg-[#040B29]'
                }`}
              >
                <div
                  className={`relative flex flex-1 items-center justify-center overflow-hidden ${
                    activePost.videoSrc
                      ? 'bg-[#040B29]'
                      : activePost.imageFit === 'contain'
                        ? 'bg-white p-2 sm:p-3'
                        : activePost.imageFit === 'contain-dark'
                          ? 'bg-[#040B29] p-2 sm:p-3'
                          : 'bg-[#040B29]'
                  }`}
                >
                  {activePost.videoSrc ? (
                    <video
                      key={activePost.videoSrc}
                      controls
                      playsInline
                      preload="metadata"
                      poster={activePost.imageSrc}
                      aria-label={activePost.imageAlt}
                      className="block aspect-video max-h-[420px] w-full bg-[#040B29] object-contain"
                    >
                      <source src={activePost.videoSrc} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={activePost.imageSrc}
                      alt={activePost.imageAlt}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={
                        activePost.imageFit === 'contain'
                          ? 'block max-h-[540px] w-full object-contain'
                          : activePost.imageFit === 'contain-dark'
                            ? 'block max-h-[420px] w-full object-contain'
                            : 'block h-full max-h-[380px] w-full object-cover lg:max-h-none'
                      }
                    />
                  )}
                </div>
                <figcaption className="border-t border-white/10 bg-[#040B29] px-5 py-3 text-xs leading-relaxed text-slate-300">
                  {activePost.imageCaption}
                </figcaption>
              </div>
            </div>

            {/* 2. Full-Width Horizontal Proof Band (Key Metrics OR Partnership Representatives) */}
            {activePost.keyMetrics && activePost.keyMetrics.length > 0 && (
              <div className="border-y border-slate-200 bg-[#F8FAFC]">
                <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {activePost.keyMetrics.map((metric) => (
                    <div key={metric.label} className="px-6 py-5">
                      <div className="font-mono text-2xl font-bold tabular-nums text-[#0B34D6] sm:text-3xl">
                        {metric.value}
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-[#040B29]">
                        {metric.label}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{metric.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activePost.signatories && activePost.signatories.length > 0 && (
              <div className="border-y border-slate-200 bg-[#F8FAFC]">
                <div className="border-b border-slate-200/80 px-6 py-2.5 text-xs font-semibold text-[#040B29]">
                  {activePost.signatoriesHeading}
                </div>
                <dl
                  className={`grid grid-cols-1 divide-y divide-slate-200 sm:divide-x sm:divide-y-0 ${
                    activePost.signatories.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                  }`}
                >
                  {activePost.signatories.map((item) => (
                    <div key={item.organization} className="px-6 py-4">
                      <dt className="text-xs font-semibold text-[#0B34D6]">{item.organization}</dt>
                      <dd className="mt-0.5 text-sm font-bold text-[#040B29]">
                        {item.representative}
                      </dd>
                      <dd className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.role}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* 3. Full-Width Structured Body Sections (Balanced Grids, Zero Orphan Blanks) */}
            <div className="space-y-8 p-6 sm:p-8">
              {/* Primary Impact / Hidden Cost Breakdown */}
              <div>
                <h3 className="font-display text-lg font-bold text-[#040B29] sm:text-xl">
                  {activePost.impactHeading}
                </h3>
                <div
                  className={`mt-4 grid grid-cols-1 gap-4 ${
                    activePost.impactPoints.length === 4
                      ? 'sm:grid-cols-2 lg:grid-cols-4'
                      : 'md:grid-cols-3'
                  }`}
                >
                  {activePost.impactPoints.map((point) => (
                    <div
                      key={point.index}
                      className="flex flex-col rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#0B34D6]">
                        {point.index}
                      </span>
                      <h4 className="mt-1.5 font-display text-base font-bold leading-snug text-[#040B29]">
                        {point.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {point.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Executive Pull Quote */}
              {activePost.quote && (
                <blockquote className="rounded-xl border border-[#0B34D6]/20 border-s-4 border-s-[#0B34D6] bg-[#F8FAFC] px-6 py-5 sm:px-7">
                  <p className="text-[15px] font-medium italic leading-relaxed text-[#040B29] sm:text-base">
                    “{activePost.quote.text}”
                  </p>
                  <footer className="mt-3 text-xs font-semibold text-[#0B34D6]">
                    — {activePost.quote.attribution}
                  </footer>
                </blockquote>
              )}

              {/* Structured Comparison Table (Manual vs. GSD DocAI) */}
              {activePost.comparisonTable && (
                <div className="border-t border-slate-200 pt-7">
                  <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
                    <h3 className="font-display text-lg font-bold text-[#040B29] sm:text-xl">
                      {activePost.comparisonTable.heading}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {activePost.comparisonTable.intro}
                  </p>

                  <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full min-w-[540px] border-collapse text-start text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-[#040B29]">
                          <th className="w-[24%] px-4 py-3 text-start">
                            {activePost.comparisonTable.headers[0]}
                          </th>
                          <th className="w-[38%] px-4 py-3 text-start text-slate-600">
                            {activePost.comparisonTable.headers[1]}
                          </th>
                          <th className="w-[38%] bg-[#040B29] px-4 py-3 text-start text-white">
                            {activePost.comparisonTable.headers[2]}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {activePost.comparisonTable.rows.map((row) => (
                          <tr key={row.metric}>
                            <td className="px-4 py-3 font-semibold text-[#040B29]">
                              {row.metric}
                            </td>
                            <td className="px-4 py-3 text-slate-600">{row.legacy}</td>
                            <td className="bg-[#0B34D6]/[0.05] px-4 py-3 font-semibold text-[#0B34D6]">
                              {row.automated}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Additional Structured Sections (4 items -> 2x2 grid; 3 items -> 3-col grid, zero blanks) */}
              {activePost.extraSections?.map((section) => {
                const gridColsClass =
                  section.points.length === 3
                    ? 'grid-cols-1 md:grid-cols-3'
                    : section.points.length === 4
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-1 sm:grid-cols-2';
                return (
                  <div key={section.heading} className="border-t border-slate-200 pt-7">
                    <h3 className="font-display text-lg font-bold text-[#040B29] sm:text-xl">
                      {section.heading}
                    </h3>
                    <div className={`mt-4 grid gap-4 ${gridColsClass}`}>
                      {section.points.map((point) => (
                        <div
                          key={point.index}
                          className="flex flex-col rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                        >
                          <div className="font-mono text-xs font-semibold tabular-nums text-[#0B34D6]">
                            {point.index}
                          </div>
                          <h4 className="mt-1.5 font-display text-base font-bold leading-snug text-[#040B29]">
                            {point.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            {point.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Optional Attached Presentation Deck (PDF) */}
              {activePost.attachmentPdf && (
                <div className="overflow-hidden rounded-xl border border-[#0B34D6]/25 bg-[#040B29] text-white">
                  <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0B34D6] text-white">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-mono text-[11px] font-medium text-[#BDE5F6]">
                          {activePost.attachmentPdf.slidesCountLabel}
                        </div>
                        <h3 className="mt-1 font-display text-base font-bold text-white sm:text-lg">
                          {activePost.attachmentPdf.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {activePost.attachmentPdf.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <a
                        href={activePost.attachmentPdf.src}
                        download={activePost.attachmentPdf.fileName}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#040B29] whitespace-nowrap transition-colors hover:bg-[#BDE5F6]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{activePost.attachmentPdf.downloadLabel}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setShowPdfPreview((prev) => !prev)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-white/20"
                      >
                        {showPdfPreview ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>{activePost.attachmentPdf.previewHideLabel}</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>{activePost.attachmentPdf.previewOpenLabel}</span>
                          </>
                        )}
                      </button>
                      <a
                        href={activePost.attachmentPdf.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/20 px-3 py-2 text-xs font-medium text-[#BDE5F6] whitespace-nowrap transition-colors hover:border-white/40 hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{activePost.attachmentPdf.openNewTabLabel}</span>
                      </a>
                    </div>
                  </div>

                  {showPdfPreview && (
                    <div className="border-t border-white/15 bg-[#0B132B] p-3 sm:p-4">
                      <iframe
                        src={`${activePost.attachmentPdf.src}#view=FitH`}
                        title={activePost.attachmentPdf.title}
                        className="h-[520px] w-full rounded-lg border border-white/10 bg-white sm:h-[640px]"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* 4. Unified Executive Closing CTA Banner */}
              <div className="rounded-xl bg-[#040B29] p-6 text-white sm:p-7">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="max-w-3xl">
                    {activePost.closingHeading && (
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {activePost.closingHeading}
                      </h3>
                    )}
                    <p
                      className={`${
                        activePost.closingHeading ? 'mt-2' : ''
                      } text-sm font-medium leading-relaxed text-slate-100 sm:text-[15px]`}
                    >
                      {activePost.closingParagraph}
                    </p>
                    {activePost.closingSecondaryParagraph && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        {activePost.closingSecondaryParagraph}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyShareLink(activePost)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/20"
                    >
                      {copiedId === activePost.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#BDE5F6]" />
                          <span>{isRtl ? 'تم نسخ رابط المقال' : 'Article Link Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5 text-[#BDE5F6]" />
                          <span>{isRtl ? 'نسخ رابط المقال' : 'Copy Article Link'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestDemo(activePost.demoPreselect)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#040B29] whitespace-nowrap shrink-0 transition-colors hover:bg-[#BDE5F6]"
                    >
                      <span>{activePost.ctaLabel}</span>
                      <ArrowRight className={`h-4 w-4 ${arrowDirClass}`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Optional About Partner Organizations & Media Inquiries */}
              {activePost.aboutOrganizations && activePost.aboutOrganizations.length > 0 && (
                <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 md:grid-cols-2">
                  {activePost.aboutOrganizations.map((org) => (
                    <div
                      key={org.name}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                    >
                      <div>
                        <h3 className="font-display text-base font-bold text-[#040B29]">
                          {org.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {org.description}
                        </p>
                      </div>
                      <a
                        href={org.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0B34D6] hover:underline"
                      >
                        <span dir="ltr">{org.websiteLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              )}

              {activePost.mediaInquiries && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                  <h3 className="font-display text-base font-bold text-[#040B29]">
                    {activePost.mediaInquiries.heading}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{activePost.mediaInquiries.intro}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
                    <span className="text-slate-600">
                      <strong className="font-semibold text-[#040B29]">
                        {activePost.mediaInquiries.emailLabel}:
                      </strong>{' '}
                      <a
                        dir="ltr"
                        href={`mailto:${activePost.mediaInquiries.email}`}
                        className="font-mono text-[#0B34D6] hover:underline"
                      >
                        {activePost.mediaInquiries.email}
                      </a>
                    </span>
                    <span className="text-slate-600">
                      <strong className="font-semibold text-[#040B29]">
                        {activePost.mediaInquiries.phoneLabel}:
                      </strong>{' '}
                      <a
                        dir="ltr"
                        href={`tel:${activePost.mediaInquiries.phone.replace(/\s+/g, '')}`}
                        className="font-mono text-[#0B34D6] hover:underline"
                      >
                        {activePost.mediaInquiries.phone}
                      </a>
                    </span>
                    <span className="text-slate-600">
                      <strong className="font-semibold text-[#040B29]">
                        {activePost.mediaInquiries.websiteLabel}:
                      </strong>{' '}
                      <a
                        dir="ltr"
                        href={activePost.mediaInquiries.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[#0B34D6] hover:underline"
                      >
                        {activePost.mediaInquiries.websiteText}
                      </a>
                    </span>
                  </div>
                </div>
              )}

              {/* Clean Unboxed Topics Footer Line */}
              <div className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                {activePost.topics.join(' · ')}
              </div>
            </div>
          </article>
        )}
      </section>
    </>
  );
}
