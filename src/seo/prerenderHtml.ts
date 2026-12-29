import {
  ARABIC_HUB_DATA,
  ARABIC_LANDING_PAGES,
  getArabicLandingPageById,
} from '../data/arabicLandingPages';
import {
  isArabicPageId,
  SECTION_SEO_LIST,
  SectionSeoConfig,
} from './sectionMeta';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildHreflangTags(section: SectionSeoConfig, origin: string): string {
  if (!section.alternateSlug) {
    return '';
  }
  const cleanOrigin = origin.replace(/\/+$/, '');
  const canonicalUrl = section.slug === '/' ? `${cleanOrigin}/` : `${cleanOrigin}${section.slug}`;
  const alternateUrl =
    section.alternateSlug === '/'
      ? `${cleanOrigin}/`
      : `${cleanOrigin}${section.alternateSlug}`;
  const sectionLang = section.lang ?? 'en';
  const altLang = sectionLang === 'ar' ? 'en' : 'ar';
  const defaultUrl = sectionLang === 'en' ? canonicalUrl : alternateUrl;

  return [
    `<link rel="alternate" hreflang="${sectionLang}" href="${escapeHtml(canonicalUrl)}" />`,
    `<link rel="alternate" hreflang="${altLang}" href="${escapeHtml(alternateUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(defaultUrl)}" />`,
  ].join('\n    ');
}

export function buildPrerenderJsonLd(section: SectionSeoConfig, origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const canonicalUrl = section.slug === '/' ? `${cleanOrigin}/` : `${cleanOrigin}${section.slug}`;
  const imageUrl = `${cleanOrigin}${section.ogImage}`;
  const sectionLang = section.lang ?? 'en';

  const breadcrumbs: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: sectionLang === 'ar' ? 'شركة GSD Technologies مصر' : 'GSD Technologies Egypt',
      item: `${cleanOrigin}/`,
    },
  ];

  if (section.slug.startsWith('/ar/')) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: 'الحلول العربية',
      item: `${cleanOrigin}/ar`,
    });
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 3,
      name: section.title,
      item: canonicalUrl,
    });
  } else if (section.slug.startsWith('/ecosystem/')) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: 'GSD Services Ecosystem',
      item: `${cleanOrigin}/gsd-services-ecosystem`,
    });
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 3,
      name: section.title,
      item: canonicalUrl,
    });
  } else if (section.slug.startsWith('/solutions/')) {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: 'Our Solutions',
      item: `${cleanOrigin}/our-solutions`,
    });
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 3,
      name: section.title,
      item: canonicalUrl,
    });
  } else if (section.slug !== '/') {
    breadcrumbs.push({
      '@type': 'ListItem',
      position: 2,
      name: section.title,
      item: canonicalUrl,
    });
  }

  const graphNodes: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: section.title,
      description: section.description,
      keywords: section.keywords,
      inLanguage: sectionLang,
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: imageUrl,
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs,
      },
    },
  ];

  if (isArabicPageId(section.id) && section.id !== 'ar-hub') {
    const arPage = getArabicLandingPageById(section.id);
    if (arPage && arPage.faqs.length > 0) {
      graphNodes.push({
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: arPage.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }
  }

  return `<script id="gsd-section-jsonld" type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  })}</script>`;
}

/**
 * Generates clean, crawler-readable semantic HTML that is injected inside
 * `<noscript>...</noscript>` at build time for every route.
 * Search engine crawlers and non-JS clients read all headings, ROI metrics,
 * comparison tables, FAQs, and internal links directly from static HTML, while
 * browsers with JavaScript enabled never flash unstyled text before React mounts.
 */
export function buildPrerenderBodyHtml(section: SectionSeoConfig): string {
  if (section.id === 'ar-hub') {
    const cardsHtml = ARABIC_LANDING_PAGES.map(
      (page) => `
      <article>
        <h2><a href="${escapeHtml(page.slug)}">${escapeHtml(page.h1)}</a></h2>
        <p>${escapeHtml(page.heroSummary)}</p>
        <ul>${page.metrics
          .map((m) => `<li><strong>${escapeHtml(m.value)}</strong> — ${escapeHtml(m.label)}: ${escapeHtml(m.detail)}</li>`)
          .join('')}</ul>
      </article>`,
    ).join('');

    return `<main dir="rtl" lang="ar">
      <header>
        <p>${escapeHtml(ARABIC_HUB_DATA.badge)}</p>
        <h1>${escapeHtml(ARABIC_HUB_DATA.h1)}</h1>
        <p>${escapeHtml(ARABIC_HUB_DATA.subtitle)}</p>
      </header>
      <section>${cardsHtml}</section>
      <footer>
        <p>مكتب مصر (المقر الرئيسي): 4 شارع 151، المعادي الخبيري الشرقية، المعادي، القاهرة، مصر | sales@gsd-me.com | +20 102 631 2200</p>
        <p>مكتب سلطنة عُمان: مكاتب إكسلانس (Excellence Offices)، شارع 564، بوشر، مسقط، سلطنة عُمان | mady@gsd-me.com | +968 7778 6668</p>
        <nav><a href="/">English Home</a> | <a href="/gsd-services-ecosystem">Ecosystem</a> | <a href="/contact-us">تواصل معنا</a></nav>
      </footer>
    </main>`;
  }

  if (isArabicPageId(section.id)) {
    const page = getArabicLandingPageById(section.id);
    if (page) {
      const metricsHtml = page.metrics
        .map(
          (m) =>
            `<li><strong>${escapeHtml(m.value)}</strong> — ${escapeHtml(m.label)}: ${escapeHtml(m.detail)}</li>`,
        )
        .join('');
      const painPointsHtml = page.painPoints.map((p) => `<li>${escapeHtml(p)}</li>`).join('');
      const comparisonHtml = page.comparisonRows
        .map(
          (row) =>
            `<tr><th>${escapeHtml(row.criterion)}</th><td>${escapeHtml(row.legacy)}</td><td>${escapeHtml(row.gsdAi)}</td></tr>`,
        )
        .join('');
      const featuresHtml = page.features
        .map(
          (f) =>
            `<article><h3>${escapeHtml(f.title)}</h3><p>${escapeHtml(f.description)}</p></article>`,
        )
        .join('');
      const sectorsHtml = page.sectors.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
      const faqsHtml = page.faqs
        .map(
          (faq) =>
            `<article><h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p></article>`,
        )
        .join('');
      const siblingLinksHtml = ARABIC_LANDING_PAGES.map(
        (item) => `<a href="${escapeHtml(item.slug)}">${escapeHtml(item.shortTitle)}</a>`,
      ).join(' | ');

      return `<main dir="rtl" lang="ar">
        <nav aria-label="مسار التنقل"><a href="/">الرئيسية</a> / <a href="/ar">الحلول العربية</a> / <span>${escapeHtml(page.shortTitle)}</span></nav>
        <header>
          <p>${escapeHtml(page.badge)}</p>
          <h1>${escapeHtml(page.h1)}</h1>
          <p>${escapeHtml(page.heroSummary)}</p>
        </header>
        <section>
          <h2>${escapeHtml(page.roiHighlightTitle)}</h2>
          <p>${escapeHtml(page.roiHighlightSubtitle)}</p>
          <ul>${metricsHtml}</ul>
        </section>
        <section>
          <h2>${escapeHtml(page.painPointsTitle)}</h2>
          <ul>${painPointsHtml}</ul>
        </section>
        <section>
          <h2>${escapeHtml(page.comparisonTitle)}</h2>
          <table>
            <thead><tr><th>المعيار</th><th>الوضع التقليدي</th><th>حل GSD بالذكاء الاصطناعي</th></tr></thead>
            <tbody>${comparisonHtml}</tbody>
          </table>
        </section>
        <section>
          <h2>${escapeHtml(page.featuresTitle)}</h2>
          ${featuresHtml}
        </section>
        <section>
          <h2>${escapeHtml(page.sectorsTitle)}</h2>
          <ul>${sectorsHtml}</ul>
        </section>
        <section>
          <h2>الأسئلة الشائعة</h2>
          ${faqsHtml}
        </section>
        <footer>
          <p>${escapeHtml(page.bottomCtaTitle)} — ${escapeHtml(page.bottomCtaSubtitle)}</p>
          <nav>${siblingLinksHtml} | <a href="/ar">الحلول العربية</a> | <a href="/contact-us">تواصل معنا</a></nav>
        </footer>
      </main>`;
    }
  }

  // English and general routes: clean pre-rendered semantic skeleton with internal crawlable links
  const navLinksHtml = SECTION_SEO_LIST.map(
    (item) => `<a href="${escapeHtml(item.slug)}">${escapeHtml(item.title)}</a>`,
  ).join(' | ');

  return `<main lang="en" dir="ltr">
    <header>
      <h1>${escapeHtml(section.title)}</h1>
      <p>${escapeHtml(section.description)}</p>
    </header>
    <section>
      <p>GSD Technologies Egypt — AI Enterprise Solutions Provider delivering on-premise AI Video Analytics, Industrial HSE &amp; PPE Detection (Carrot Vision AI), Open-Platform VMS (Eocortex &amp; Aipix), Intelligent Document Management (GSD DocAI), and Retail POS Video Analytics across Egypt, Saudi Arabia, and MEA.</p>
      <p>Egypt Office (HQ): 4 Street 151, Maadi Al Khabiri Ash Sharqeyah, Maadi, Cairo, Egypt | Email: sales@gsd-me.com | Phone: +20 102 631 2200</p>
      <p>Oman Office: Excellence Offices, 564 St., Bawsher, Muscat, Sultanate of Oman | Email: mady@gsd-me.com | Mobile: +968 7778 6668</p>
    </section>
    <section dir="rtl" lang="ar">
      <h2>شركة GSD Technologies مصر (جي اس دي تكنولوجيز مصر) — تحليل الفيديو بالذكاء الاصطناعي في مصر وأنظمة السلامة والصحة المهنية بالكاميرات</h2>
      <p>تقدم شركة جي اس دي تكنولوجيز مصر حلول تحليل الفيديو بالذكاء الاصطناعي في مصر وأنظمة السلامة والصحة المهنية بالكاميرات، وتطوير كاميرات المراقبة القائمة عبر Eocortex و Aipix، وأرشفة المستندات بالذكاء الاصطناعي (GSD DocAI)، وربط الكاميرات بنقاط البيع POS بتشغيل محلي On-Premises.</p>
      <nav><a href="/ar">بوابة الحلول العربية</a> | <a href="/ar/industrial-hse-safety">أنظمة السلامة والصحة المهنية بالكاميرات</a> | <a href="/ar/ai-video-analytics-upgrade">تحليل الفيديو بالذكاء الاصطناعي في مصر</a> | <a href="/ar/gsd-docai-document-management">أرشفة المستندات بالذكاء الاصطناعي</a> | <a href="/ar/retail-pos-video-analytics">ربط الكاميرات بنقاط البيع POS</a></nav>
    </section>
    <nav aria-label="Site Directory">${navLinksHtml}</nav>
  </main>`;
}
