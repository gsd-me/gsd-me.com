import React, {useMemo, useState} from 'react';
import {ArrowRight, Check, Newspaper, Share2} from 'lucide-react';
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

export function NewsBlogSection({onNavigateHome, onRequestDemo}: NewsBlogSectionProps) {
  const {lang, isRtl} = useLanguage();
  const posts = useMemo(() => getNewsBlogPosts(lang), [lang]);

  const [categoryFilter, setCategoryFilter] = useState<'all' | NewsCategoryType>('all');
  const [selectedPostId, setSelectedPostId] = useState<string>(posts[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const arrowDirClass = isRtl ? 'rotate-180' : '';

  const filteredPosts = useMemo(() => {
    if (categoryFilter === 'all') return posts;
    return posts.filter((post) => post.categoryType === categoryFilter);
  }, [posts, categoryFilter]);

  const activePost: ResolvedNewsBlogPost | null =
    filteredPosts.find((p) => p.id === selectedPostId) ?? filteredPosts[0] ?? null;

  const handleCopyShareLink = async (post: ResolvedNewsBlogPost) => {
    const shareUrl = `${window.location.origin}/news-blog#${post.slug}`;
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
      id: 'news',
      label: isRtl ? 'أخبار الشركة والشراكات' : 'Company News',
      count: posts.filter((p) => p.categoryType === 'news').length,
    },
    {
      id: 'blog',
      label: isRtl ? 'المدونة والمقالات التقنية' : 'Insights & Blog',
      count: posts.filter((p) => p.categoryType === 'blog').length,
    },
  ];

  return (
    <>
      <PageHeaderBanner
        breadcrumbLabel={isRtl ? 'الأخبار والمدونة' : 'News & Blog'}
        eyebrow={
          isRtl
            ? 'أخبار الشركة والشراكات والمقالات التقنية · مصر والشرق الأوسط'
            : 'Company Announcements, Partnerships & AI Safety Insights · Egypt & MEA'
        }
        title={
          isRtl
            ? 'أخبار GSD Technologies ومدونة الذكاء الاصطناعي والسلامة الصناعية'
            : 'GSD Technologies News & Industrial AI Insights Blog'
        }
        description={
          isRtl
            ? 'تابع أحدث شراكاتنا الاستراتيجية وإطلاقات المنظومات والمقالات الهندسية حول تحليلات الفيديو بالذكاء الاصطناعي والسلامة والصحة المهنية (HSE) في مصر والمنطقة.'
            : 'Follow our latest strategic partnerships, regional deployments, and engineering perspectives on AI Video Analytics, Industrial HSE, Fire & Gas integration, and enterprise transformation.'
        }
        onNavigateHome={onNavigateHome}
        onRequestDemo={() => onRequestDemo()}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Filter Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-medium text-[#0B34D6]">
              {isRtl ? 'غرفة الأخبار والمدونة' : 'Newsroom & Editorial'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#040B29]">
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

        {/* Multi-post selector strip (appears automatically as more posts are published) */}
        {filteredPosts.length > 1 && (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => {
              const isCurrent = activePost?.id === post.id;
              return (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setSelectedPostId(post.id)}
                  className={`flex flex-col justify-between rounded-xl border p-4 text-start transition-colors ${
                    isCurrent
                      ? 'border-[#0B34D6] bg-white'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="text-xs font-medium text-[#0B34D6]">{post.categoryLabel}</div>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-[#040B29]">
                      {post.title}
                    </h3>
                  </div>
                  <div className="mt-3 text-xs text-slate-500">
                    {post.location} · {post.readTime}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Article or Empty Category State */}
        {!activePost ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
            <Newspaper className="h-9 w-9 text-slate-400" />
            <h3 className="mt-3 font-display text-lg font-bold text-[#040B29]">
              {isRtl ? 'مقالات تقنية جديدة قريباً' : 'Technical Blog Articles Coming Soon'}
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              {isRtl
                ? 'يعمل فريقنا الهندسي في القاهرة حالياً على إعداد مقالات متخصصة في تحليلات الفيديو والسلامة الصناعية. يمكنك استعراض أحدث أخبار الشركة والشراكات الآن.'
                : 'Our Cairo engineering team is preparing deep-dive technical guides on AI Video Analytics and Industrial HSE. Switch to All Updates to read our latest partnership news.'}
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
            className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Visual Column: Full Portrait Announcement Poster + Signatories */}
              <div className="flex flex-col justify-between border-b border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-e">
                <div>
                  <figure className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                    <img
                      src={activePost.imageSrc}
                      alt={activePost.imageAlt}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="block h-auto w-full object-contain"
                    />
                  </figure>
                  <figcaption className="mt-3 text-xs leading-relaxed text-slate-500">
                    {activePost.imageCaption}
                  </figcaption>
                </div>

                {/* Partnership Representatives & Target Sectors */}
                <div className="mt-8 space-y-6 border-t border-slate-200 pt-6">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#040B29]">
                      {activePost.signatoriesHeading}
                    </h3>
                    <dl className="mt-3 divide-y divide-slate-200">
                      {activePost.signatories.map((item) => (
                        <div key={item.organization} className="py-3 first:pt-0 last:pb-0">
                          <dt className="text-xs font-semibold text-[#0B34D6]">
                            {item.organization}
                          </dt>
                          <dd className="mt-0.5 text-sm font-semibold text-[#040B29]">
                            {item.representative}
                          </dd>
                          <dd className="mt-0.5 text-xs leading-relaxed text-slate-600">
                            {item.role}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="border-t border-slate-200 pt-5">
                    <div className="text-xs font-semibold text-[#040B29]">
                      {activePost.sectorsLabel}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {activePost.sectors.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Editorial Article Body Column */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div>
                  {/* Quiet Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-[#0B34D6]">{activePost.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePost.dateLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePost.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePost.readTime}</span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold leading-snug tracking-tight text-[#040B29] sm:text-3xl [text-wrap:balance]">
                    {activePost.title}
                  </h2>

                  {/* Lead Paragraphs */}
                  <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                    {activePost.introParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {/* Editorial 3-Point Impact Breakdown */}
                  <div className="mt-8 border-t border-slate-200 pt-7">
                    <h3 className="font-display text-lg font-bold text-[#040B29] sm:text-xl">
                      {activePost.impactHeading}
                    </h3>

                    <div className="mt-5 divide-y divide-slate-200">
                      {activePost.impactPoints.map((point) => (
                        <div key={point.index} className="py-5 first:pt-1 last:pb-1">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs font-semibold tabular-nums text-[#0B34D6]">
                              {point.index}
                            </span>
                            <h4 className="font-display text-base font-bold text-[#040B29]">
                              {point.title}
                            </h4>
                          </div>
                          <p className="mt-2 ps-7 text-sm leading-relaxed text-slate-600">
                            {point.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Closing Statement */}
                  <p className="mt-7 border-t border-slate-200 pt-6 text-[15px] font-medium leading-relaxed text-[#040B29]">
                    {activePost.closingParagraph}
                  </p>

                  {/* Clean Unboxed Topics Line */}
                  <div className="mt-6 text-xs leading-relaxed text-slate-500">
                    {activePost.topics.join(' · ')}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
                  <button
                    type="button"
                    onClick={() => handleCopyShareLink(activePost)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#040B29] whitespace-nowrap shrink-0 transition-colors hover:border-[#0B34D6] hover:text-[#0B34D6]"
                  >
                    {copiedId === activePost.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{isRtl ? 'تم نسخ رابط الخبر' : 'Article Link Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5 text-[#0B34D6]" />
                        <span>{isRtl ? 'نسخ رابط الخبر' : 'Copy Article Link'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestDemo(activePost.demoPreselect)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0B34D6] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#06249E]"
                  >
                    <span>
                      {isRtl
                        ? 'اطلب عرضاً لحلول Carrot Vision وبتروكور'
                        : 'Request an AI HSE & Fire/Gas Demo'}
                    </span>
                    <ArrowRight className={`h-4 w-4 ${arrowDirClass}`} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}
      </section>
    </>
  );
}
