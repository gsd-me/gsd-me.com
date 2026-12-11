import React, {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, Check, Layers, ShieldCheck} from 'lucide-react';
import type {EcosystemLandingData} from '../data/ecosystemLandingPages';
import {getEcosystemLandingPages} from '../data/ecosystemLandingPagesAr';
import {CarrotVisionDashboardPreview} from './CarrotVisionDashboardPreview';
import {useLanguage} from '../i18n/LanguageContext';
import {UI_STRINGS} from '../i18n/uiStrings';

interface EcosystemLandingViewProps {
  data: EcosystemLandingData;
  onNavigateHub: (targetSection?: 'top' | 'ecosystem' | 'solutions' | 'contact') => void;
  onNavigateEcosystemPage: (slug: string) => void;
  onRequestDemo: (preselectedSolution: string) => void;
}

export function EcosystemLandingView({
  data,
  onNavigateHub,
  onNavigateEcosystemPage,
  onRequestDemo,
}: EcosystemLandingViewProps) {
  const {lang, isRtl} = useLanguage();
  const t = UI_STRINGS[lang];
  const allEcosystemPages = getEcosystemLandingPages(lang);
  const [activeTabId, setActiveTabId] = useState(data.interactiveTabsSection.tabs[0]?.id ?? '');

  useEffect(() => {
    setActiveTabId(data.interactiveTabsSection.tabs[0]?.id ?? '');
  }, [data.id, data.interactiveTabsSection.tabs]);

  const activeTab =
    data.interactiveTabsSection.tabs.find((tab) => tab.id === activeTabId) ??
    data.interactiveTabsSection.tabs[0];

  const arrowDirClass = isRtl ? 'rotate-180' : '';
  const challengeGridCols =
    data.challengesSection.items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';
  const architectureGridCols =
    data.architectureSection.items.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2';

  const copy =
    lang === 'ar'
      ? {
          backToEcosystem: 'العودة إلى منظومة الخدمات',
          bookDemo: 'اطلب عرضاً مباشراً أو POC',
          challengePrefix: 'التحدي',
          solutionPrefix: 'الحل عبر GSD',
          crossNavEyebrow: 'منظومة GSD الكاملة للذكاء الاصطناعي',
          crossNavHeading: 'استكشف جميع حلول منظومة GSD Technologies الثمانية',
          currentBadge: 'الصفحة الحالية',
          openLandingPage: 'عرض صفحة الحل',
          bottomCtaEyebrow: 'فريق الهندسة والتكامل — المعادي، القاهرة',
          bottomCtaTitle: `جاهز لتطبيق ${data.shortName} داخل مؤسستك؟`,
          bottomCtaBody:
            'تواصل مع مهندسينا لحجز عرض عملي مباشر أو تقييم فني وعائد استثماري (ROI) مخصص لموقعك.',
          bottomCtaBtn: 'احجز جلسة استعراض تقنية',
        }
      : {
          backToEcosystem: 'All Ecosystem Solutions',
          bookDemo: 'Book Live Demo / POC',
          challengePrefix: 'Challenge',
          solutionPrefix: 'GSD Solution',
          crossNavEyebrow: 'Complete 8-Platform GSD AI Ecosystem',
          crossNavHeading: 'Explore every dedicated solution landing page',
          currentBadge: 'Viewing',
          openLandingPage: 'Open Solution Page',
          bottomCtaEyebrow: 'Cairo Engineering & Integration Team',
          bottomCtaTitle: `Ready to deploy ${data.shortName} in your organization?`,
          bottomCtaBody:
            'Connect with our Maadi, Cairo engineering specialists for a tailored live demonstration, architecture review, or on-site POC.',
          bottomCtaBtn: 'Schedule Technical Demo',
        };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Compact Executive Hero Banner */}
      <section className="relative overflow-hidden bg-[#040B29] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <picture className="contents">
            {data.heroImage.src.endsWith('.jpg') && (
              <source type="image/webp" srcSet={data.heroImage.src.replace(/\.jpg$/, '.webp')} />
            )}
            <img
              src={data.heroImage.src}
              alt=""
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-20"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B34D6]/85 via-[#071A66]/90 to-[#040B29]/96" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-300"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHub('top');
              }}
              className="transition-colors hover:text-white hover:underline"
            >
              {t.common.homeBreadcrumb}
            </a>
            <span aria-hidden="true" className="text-white/40">
              /
            </span>
            <a
              href="/gsd-services-ecosystem"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHub('ecosystem');
              }}
              className="transition-colors hover:text-white hover:underline"
            >
              {t.ecosystem.breadcrumb}
            </a>
            <span aria-hidden="true" className="text-white/40">
              /
            </span>
            <span className="font-medium text-[#BDE5F6]">{data.shortName}</span>
          </nav>

          {/* Hero Two-Column Content */}
          <div className="mt-5 grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <p className="text-xs font-medium text-[#BDE5F6]">
                {data.index} · {data.eyebrow}
              </p>
              <h1 className="mt-2.5 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                {data.h1}
              </h1>
              <p className="mt-3 text-sm font-medium text-[#BDE5F6] sm:text-base">
                {data.subtitle}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {data.lead}
              </p>

              <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => onRequestDemo(data.demoPreselect)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#040B29] whitespace-nowrap shrink-0 transition-colors hover:bg-[#BDE5F6]"
                >
                  <span>{copy.bookDemo}</span>
                  <ArrowRight className={`h-4 w-4 ${arrowDirClass}`} />
                </button>
                <a
                  href="/gsd-services-ecosystem"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHub('ecosystem');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-medium text-[#BDE5F6] whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline sm:justify-start"
                >
                  <ArrowLeft className={`h-4 w-4 ${arrowDirClass}`} />
                  <span>{copy.backToEcosystem}</span>
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#08164D]">
                <picture className="contents">
                  {data.heroImage.src.endsWith('.jpg') && (
                    <source
                      type="image/webp"
                      srcSet={data.heroImage.src.replace(/\.jpg$/, '.webp')}
                    />
                  )}
                  <img
                    src={data.heroImage.src}
                    alt={data.heroImage.alt}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                </picture>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-white">{data.shortName}</div>
                    <div className="text-slate-300">{data.category}</div>
                  </div>
                  {data.vendorLogos && data.vendorLogos.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      {data.vendorLogos.map((logo) => (
                        <img
                          key={logo.src}
                          src={logo.src}
                          alt={logo.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-6 w-auto max-w-[92px] shrink-0 rounded bg-white/95 px-2 py-0.5 object-contain"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column KPI Ribbon */}
          <div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/15 pt-6 lg:grid-cols-4 lg:gap-8">
            {data.kpis.map((kpi) => (
              <div key={kpi.label} className="min-w-0">
                <div
                  dir="ltr"
                  className={`font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-3xl ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  {kpi.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#BDE5F6] sm:text-sm">
                  {kpi.label}
                </div>
                <div className="mt-0.5 text-xs text-slate-300">{kpi.context}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Formula / Strategic Metric Banner */}
      {data.formulaBanner && (
        <section className="border-b border-slate-200 bg-[#08164D] text-white">
          <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 lg:max-w-xl">
                <p className="text-xs font-medium text-[#BDE5F6]">{data.formulaBanner.eyebrow}</p>
                <h2 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                  {data.formulaBanner.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {data.formulaBanner.note}
                </p>
              </div>
              <div className="rounded-lg border border-white/15 bg-[#040B29]/90 px-5 py-4 lg:max-w-xl">
                <p className="font-mono text-xs font-semibold leading-relaxed text-[#BDE5F6] sm:text-sm">
                  {data.formulaBanner.formula}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Challenges Solved Section */}
      <section className="border-b border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl border-b border-slate-200 pb-5">
            <p className="text-xs font-medium text-[#0B34D6]">{data.challengesSection.eyebrow}</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#040B29] sm:text-3xl [text-wrap:balance]">
              {data.challengesSection.heading}
            </h2>
            {data.challengesSection.subcopy && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {data.challengesSection.subcopy}
              </p>
            )}
          </div>

          <div className={`mt-7 grid grid-cols-1 gap-5 ${challengeGridCols}`}>
            {data.challengesSection.items.map((item) => (
              <div
                key={item.index}
                className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#0B34D6]">
                    {item.index} · {copy.challengePrefix}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#040B29] sm:text-lg">
                    {item.challenge}
                  </h3>
                  <div className="mt-3.5 flex items-start gap-2.5 border-t border-slate-200 pt-3.5 text-sm leading-relaxed text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B34D6]" />
                    <span>{item.resolution}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture / Core Modules Section */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0B34D6]">{data.architectureSection.eyebrow}</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#040B29] sm:text-3xl [text-wrap:balance]">
              {data.architectureSection.heading}
            </h2>
            {data.architectureSection.subcopy && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {data.architectureSection.subcopy}
              </p>
            )}
          </div>

          <div className={`mt-7 grid grid-cols-1 gap-5 ${architectureGridCols}`}>
            {data.architectureSection.items.map((card) => (
              <div
                key={`${card.index}-${card.title}`}
                className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#0B34D6]">{card.index}</span>
                  <span className="font-medium text-slate-500">{card.tag}</span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#040B29]">{card.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{card.detail}</p>
                {card.bullets && card.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700 sm:text-sm"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B34D6]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Deep-Dive Tabs Section (7 Sectors, 3 Case Studies, Suites, etc.) */}
      <section className="border-b border-slate-200 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#0B34D6]">
              {data.interactiveTabsSection.eyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#040B29] sm:text-3xl [text-wrap:balance]">
              {data.interactiveTabsSection.heading}
            </h2>
            {data.interactiveTabsSection.subcopy && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {data.interactiveTabsSection.subcopy}
              </p>
            )}
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]">
            {/* Tab Bar */}
            <div
              role="tablist"
              aria-label={data.interactiveTabsSection.heading}
              className="flex flex-wrap gap-2 border-b border-slate-200 bg-[#040B29] p-3.5 sm:px-6"
            >
              {data.interactiveTabsSection.tabs.map((tab) => {
                const isSelected = tab.id === activeTab?.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 sm:text-sm ${
                      isSelected
                        ? 'bg-white text-[#040B29]'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Body */}
            {activeTab && (
              <div className="p-5 sm:p-7">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end">
                  <div className="max-w-3xl">
                    {activeTab.badge && (
                      <p className="font-mono text-xs font-semibold text-[#0B34D6]">
                        {activeTab.badge}
                      </p>
                    )}
                    <h3 className="mt-1 font-display text-xl font-bold text-[#040B29]">
                      {activeTab.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {activeTab.summary}
                    </p>
                  </div>
                </div>

                {activeTab.metrics && activeTab.metrics.length > 0 && (
                  <div
                    className={`mt-5 grid grid-cols-2 gap-4 border-b border-slate-200 pb-5 ${
                      activeTab.metrics.length === 4 ? 'lg:grid-cols-4' : 'sm:grid-cols-2'
                    }`}
                  >
                    {activeTab.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-slate-200 bg-white px-4 py-3"
                      >
                        <div
                          dir="ltr"
                          className={`font-mono text-xl font-bold text-[#0B34D6] tabular-nums sm:text-2xl ${
                            isRtl ? 'text-right' : 'text-left'
                          }`}
                        >
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-xs font-medium text-slate-600">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {activeTab.columns.map((col) => (
                    <div
                      key={col.title}
                      className="rounded-lg border border-slate-200 bg-white p-5"
                    >
                      <h4 className="font-display text-base font-bold text-[#040B29]">
                        {col.title}
                      </h4>
                      <ul className="mt-3.5 space-y-2.5 border-t border-slate-100 pt-3.5">
                        {col.items.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B34D6]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {data.includeCarrotDashboard && (
            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
              <CarrotVisionDashboardPreview standalone />
            </div>
          )}
        </div>
      </section>

      {/* Optional Executive Comparison Table */}
      {data.comparisonTable && (
        <section className="border-b border-slate-200 bg-[#F8FAFC] py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-[#0B34D6]">{data.comparisonTable.eyebrow}</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#040B29] sm:text-3xl [text-wrap:balance]">
                {data.comparisonTable.heading}
              </h2>
            </div>

            <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[600px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#040B29] text-white">
                    <th className="px-5 py-3.5 text-start font-display text-xs font-semibold uppercase tracking-wide text-slate-200">
                      {data.comparisonTable.columns[0]}
                    </th>
                    <th className="px-5 py-3.5 text-start font-display text-xs font-semibold uppercase tracking-wide text-slate-300">
                      {data.comparisonTable.columns[1]}
                    </th>
                    <th className="bg-[#0B34D6] px-5 py-3.5 text-start font-display text-xs font-semibold uppercase tracking-wide text-white">
                      {data.comparisonTable.columns[2]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {data.comparisonTable.rows.map((row) => (
                    <tr key={row.metric} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-semibold text-[#040B29]">{row.metric}</td>
                      <td className="px-5 py-3.5 text-slate-600">{row.legacy}</td>
                      <td className="bg-[#0B34D6]/[0.04] px-5 py-3.5 font-medium text-[#040B29]">
                        <span className="inline-flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B34D6]" />
                          <span>{row.modern}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 4-Step Implementation Roadmap + Optional References */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#0B34D6]">{data.rolloutSection.eyebrow}</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#040B29] sm:text-3xl [text-wrap:balance]">
            {data.rolloutSection.heading}
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.rolloutSection.steps.map((step) => (
            <div
              key={step.step}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="font-mono text-xs font-semibold text-[#0B34D6]">{step.step}</div>
              <h3 className="mt-1.5 font-display text-base font-bold text-[#040B29]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.detail}</p>
            </div>
          ))}
        </div>

        {data.referencesStrip && (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
            <div className="border-b border-slate-200 pb-4">
              <p className="text-xs font-medium text-[#0B34D6]">{data.referencesStrip.eyebrow}</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#040B29]">
                {data.referencesStrip.heading}
              </h2>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {data.referencesStrip.items.map((ref) => (
                <div key={ref.name} className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0B34D6]" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#040B29] sm:text-base">
                      {ref.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {ref.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Executive Demo CTA Strip */}
        <div className="mt-10 rounded-xl bg-[#040B29] p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#BDE5F6]">{copy.bottomCtaEyebrow}</p>
              <h2 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                {copy.bottomCtaTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{copy.bottomCtaBody}</p>
            </div>
            <button
              type="button"
              onClick={() => onRequestDemo(data.demoPreselect)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-[#040B29] whitespace-nowrap shrink-0 transition-colors hover:bg-[#BDE5F6]"
            >
              <span>{copy.bottomCtaBtn}</span>
              <ArrowRight className={`h-4 w-4 ${arrowDirClass}`} />
            </button>
          </div>
        </div>

        {/* Balanced 4x2 Cross-Navigation to All 8 Ecosystem Solution Landing Pages */}
        <div className="mt-10 border-t border-slate-200 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#0B34D6]">{copy.crossNavEyebrow}</p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#040B29]">
                {copy.crossNavHeading}
              </h2>
            </div>
            <a
              href="/gsd-services-ecosystem"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHub('ecosystem');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B34D6] hover:underline"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>{copy.backToEcosystem}</span>
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {allEcosystemPages.map((page) => {
              const isCurrent = page.id === data.id;
              return (
                <a
                  key={page.id}
                  href={page.slug}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
                      e.preventDefault();
                      if (!isCurrent) {
                        onNavigateEcosystemPage(page.slug);
                      }
                    }
                  }}
                  className={`group flex flex-col justify-between rounded-xl border p-4 transition-colors ${
                    isCurrent
                      ? 'border-[#0B34D6] bg-[#0B34D6]/[0.04]'
                      : 'border-slate-200 bg-white hover:border-[#0B34D6]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#0B34D6]">{page.index}</span>
                      {isCurrent && (
                        <span className="font-semibold text-[#0B34D6]">{copy.currentBadge}</span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-sm font-bold text-[#040B29] group-hover:text-[#0B34D6]">
                      {page.shortName}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{page.category}</p>
                  </div>
                  {!isCurrent && (
                    <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#040B29] group-hover:text-[#0B34D6]">
                      <span>{copy.openLandingPage}</span>
                      <ArrowRight className={`h-3.5 w-3.5 ${arrowDirClass}`} />
                    </div>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
