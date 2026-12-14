import React, {useState} from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  ChevronDown,
  Globe,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  ARABIC_HUB_DATA,
  ARABIC_LANDING_PAGES,
  ArabicLandingPageData,
} from '../data/arabicLandingPages';
import {ArabicPageId, SECTION_SEO_BY_ID, SectionId} from '../seo/sectionMeta';

interface ArabicLandingViewProps {
  pageId: ArabicPageId;
  onNavigateRoute: (routeId: SectionId, innerHash?: string) => void;
  onRequestDemo: (preselectedSolution?: string) => void;
  onSwitchToEnglish: (targetRoute: SectionId) => void;
}

export const ArabicLandingView: React.FC<ArabicLandingViewProps> = ({
  pageId,
  onNavigateRoute,
  onRequestDemo,
  onSwitchToEnglish,
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetRoute: SectionId,
  ) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      onNavigateRoute(targetRoute);
    }
  };

  if (pageId === 'ar-hub') {
    return (
      <div dir="rtl" className="bg-white text-right">
        {/* Arabic Hub Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-[#040B29] text-white">
          <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <nav
              aria-label="مسار التنقل"
              className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
            >
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, 'top')}
                className="transition-colors hover:text-white"
              >
                الرئيسية
              </a>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-white">الحلول العربية (/ar)</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-sky-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{ARABIC_HUB_DATA.badge}</span>
                </p>

                <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {ARABIC_HUB_DATA.h1}
                </h1>

                <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  {ARABIC_HUB_DATA.subtitle}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRequestDemo('تقييم حلول الذكاء الاصطناعي للمؤسسات (GSD مصر)')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B34D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1945F0]"
                  >
                    <span>{ARABIC_HUB_DATA.ctaButton}</span>
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <a
                    href="tel:+201026312200"
                    dir="ltr"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4 text-sky-300" />
                    <span>+20 102 631 2200</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSwitchToEnglish('top')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/15 px-4 py-3 text-xs font-semibold text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Globe className="h-4 w-4" />
                    <span>English Version</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="grid grid-cols-2 gap-3">
                  {ARABIC_HUB_DATA.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-sm"
                    >
                      <div dir="ltr" className="text-right font-mono text-xl font-bold text-sky-300">
                        {item.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-white">{item.label}</div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Dedicated High-Converting Arabic Landing Pages Grid */}
        <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold text-[#0B34D6]">
              4 صفحات حلول متخصصة ومُحسّنة لعائد الاستثمار
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#040B29] sm:text-3xl">
              اختر الحل المناسب لقطاعك لبدء التقييم الفوري
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              صُمّمت كل صفحة لمديري السلامة المهنية، والعمليات، وتكنولوجيا المعلومات (IT)، والمشتريات،
              مع مقارنات واضحة للتكلفة والتشغيل المحلي On-Premises.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ARABIC_LANDING_PAGES.map((page, index) => (
              <article
                key={page.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#0B34D6]/60"
              >
                <a
                  href={page.slug}
                  onClick={(e) => handleLinkClick(e, page.id)}
                  className="group relative block aspect-[16/8] w-full overflow-hidden border-b border-slate-200 bg-slate-100"
                >
                  <img
                    src={page.heroImage}
                    alt={page.heroImageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-3 right-3 rounded-md bg-[#040B29]/90 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                    0{index + 1}
                  </span>
                </a>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-[#0B34D6]">{page.badge}</p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#040B29]">
                      <a
                        href={page.slug}
                        onClick={(e) => handleLinkClick(e, page.id)}
                        className="transition-colors hover:text-[#0B34D6]"
                      >
                        {page.h1}
                      </a>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {page.heroSummary}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                      {page.metrics.slice(0, 2).map((metric) => (
                        <div key={metric.label} className="rounded-lg bg-slate-50 p-3">
                          <div
                            dir="ltr"
                            className="text-right font-mono text-base font-bold text-[#040B29]"
                          >
                            {metric.value}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-600">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                    <a
                      href={page.slug}
                      onClick={(e) => handleLinkClick(e, page.id)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0B34D6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#06249E]"
                    >
                      <span>استعرض صفحة الحل الكاملة</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onRequestDemo(page.demoSolutionName)}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#040B29] transition-colors hover:border-[#0B34D6] hover:text-[#0B34D6]"
                    >
                      <span>احجز عرضاً مجانياً</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Hub Bottom Conversion Banner */}
        <section className="border-t border-slate-200 bg-slate-50">
          <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#040B29] p-7 text-white sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-bold sm:text-3xl">
                  {ARABIC_HUB_DATA.ctaTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {ARABIC_HUB_DATA.ctaSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onRequestDemo('تقييم عائد الاستثمار وتجربة ميدانية POC')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B34D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1945F0]"
                >
                  <span>{ARABIC_HUB_DATA.ctaButton}</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const page: ArabicLandingPageData =
    ARABIC_LANDING_PAGES.find((item) => item.id === pageId) ?? ARABIC_LANDING_PAGES[0];
  const enSlug = SECTION_SEO_BY_ID[page.enCounterpartRoute]?.slug ?? '/';

  return (
    <div dir="rtl" className="bg-white text-right">
      {/* Landing Page Hero */}
      <section className="border-b border-slate-200 bg-[#040B29] text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav
            aria-label="مسار التنقل"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'top')}
              className="transition-colors hover:text-white"
            >
              الرئيسية
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/ar"
              onClick={(e) => handleLinkClick(e, 'ar-hub')}
              className="transition-colors hover:text-white"
            >
              الحلول العربية
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">{page.shortTitle}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-sky-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{page.badge}</span>
              </p>

              <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                {page.h1}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                {page.heroSummary}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onRequestDemo(page.demoSolutionName)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B34D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1945F0]"
                >
                  <span>{page.primaryCtaLabel}</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <a
                  href="tel:+201026312200"
                  dir="ltr"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-sky-300" />
                  <span>+20 102 631 2200</span>
                </a>
                <a
                  href={enSlug}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      onSwitchToEnglish(page.enCounterpartRoute);
                    }
                  }}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-md border border-white/15 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/40 hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>English Page</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-slate-900">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={page.heroImage}
                    alt={page.heroImageAlt}
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#07113A] px-4 py-3 text-xs text-slate-200">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Server className="h-3.5 w-3.5 text-sky-300" />
                    <span>تشغيل محلي آمن On-Premises متاح 100%</span>
                  </span>
                  <span dir="ltr" className="font-mono text-[11px] text-sky-300">
                    gsd-me.com{page.slug}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Metrics Strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <h2 className="font-display text-xl font-bold text-[#040B29] sm:text-2xl">
              {page.roiHighlightTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {page.roiHighlightSubtitle}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div
                  dir="ltr"
                  className="text-right font-mono text-2xl font-bold text-[#0B34D6]"
                >
                  {metric.value}
                </div>
                <div className="mt-1.5 text-sm font-bold text-[#040B29]">{metric.label}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Points + Comparison Matrix */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="h-full rounded-xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-semibold text-[#0B34D6]">التحديات التشغيلية والمالية</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#040B29]">
                {page.painPointsTitle}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {page.painPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B34D6]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold text-[#0B34D6]">مقارنة العائد على الاستثمار</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#040B29]">
                {page.comparisonTitle}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">{page.comparisonSubtitle}</p>

              <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse text-right text-sm">
                  <thead>
                    <tr className="bg-[#040B29] text-white">
                      <th className="px-4 py-3 text-xs font-semibold">المعيار التشغيلي</th>
                      <th className="px-4 py-3 text-xs font-semibold">الوضع التقليدي</th>
                      <th className="px-4 py-3 text-xs font-semibold text-sky-300">
                        حل GSD بالذكاء الاصطناعي
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {page.comparisonRows.map((row) => (
                      <tr key={row.criterion} className="align-top">
                        <td className="px-4 py-3 font-semibold text-[#040B29]">
                          {row.criterion}
                        </td>
                        <td className="px-4 py-3 text-slate-600">{row.legacy}</td>
                        <td className="bg-blue-50/40 px-4 py-3 font-medium text-[#040B29]">
                          {row.gsdAi}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-[#040B29]">
              {page.featuresTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {page.featuresSubtitle}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {page.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="inline-block rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#0B34D6]">
                  {feature.tag}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#040B29]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors + 4-Step Rollout */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0B34D6]">
                <Building2 className="h-4 w-4" />
                <span>القطاعات المستفيدة</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-[#040B29]">
                {page.sectorsTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {page.sectors.map((sector) => (
                  <li
                    key={sector}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B34D6]" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold text-[#0B34D6]">منهجية النشر السريع</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#040B29]">
                {page.rolloutTitle}
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {page.rolloutSteps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <span dir="ltr" className="font-mono text-xs font-bold text-[#0B34D6]">
                      STEP {step.step}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-[#040B29]">{step.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section (Matches FAQPage JSON-LD) */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-semibold text-[#0B34D6]">الأسئلة الشائعة</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#040B29]">
              إجابات مباشرة لمديري العمليات وتكنولوجيا المعلومات والمشتريات
            </h2>
          </div>

          <div className="space-y-3">
            {page.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right text-sm font-bold text-[#040B29] transition-colors hover:bg-slate-50 sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0B34D6] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom High-Conversion CTA */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#040B29] p-7 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                {page.bottomCtaTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {page.bottomCtaSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onRequestDemo(page.demoSolutionName)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0B34D6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1945F0]"
              >
                <span>{page.primaryCtaLabel}</span>
                <ArrowLeft className="h-4 w-4" />
              </button>
              <a
                href="/ar"
                onClick={(e) => handleLinkClick(e, 'ar-hub')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>كل الحلول العربية</span>
              </a>
            </div>
          </div>

          {/* Cross-navigation across all 4 Arabic Landing Pages */}
          <div className="mt-10 border-t border-slate-200 pt-8">
            <h3 className="text-sm font-bold text-[#040B29]">
              استعرض بقية صفحات الحلول العربية من GSD Technologies:
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ARABIC_LANDING_PAGES.map((item) => {
                const isCurrent = item.id === page.id;
                return (
                  <a
                    key={item.id}
                    href={item.slug}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`flex flex-col justify-between rounded-lg border p-4 transition-colors ${
                      isCurrent
                        ? 'border-[#0B34D6] bg-blue-50/50 text-[#0B34D6]'
                        : 'border-slate-200 bg-white text-[#040B29] hover:border-[#0B34D6]/60'
                    }`}
                  >
                    <span className="text-xs font-bold">{item.shortTitle}</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0B34D6]">
                      <span>{isCurrent ? 'الصفحة الحالية' : 'افتح الصفحة'}</span>
                      {!isCurrent && <ArrowLeft className="h-3 w-3" />}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
