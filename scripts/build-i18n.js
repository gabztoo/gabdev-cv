#!/usr/bin/env node
/*
 * Generates the static, indexable language pages and SEO files.
 *
 *   index.html     (Portuguese, the source of truth: edit this one)
 *   en/index.html  (generated)
 *   es/index.html  (generated)
 *   sitemap.xml    (generated)
 *
 * Texts come from the `translations` dictionary in main.js. Every element with
 * data-i18n / data-i18n-placeholder is pre-rendered in the target language, so
 * search engines and AI crawlers (which usually do not run JavaScript) read the
 * full content of each language at its own URL.
 *
 * Usage: node scripts/build-i18n.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://gabdev-cv.vercel.app';
const TODAY = new Date().toISOString().slice(0, 10);

const LANGS = {
  pt: { dir: '', url: `${SITE}/`, htmlLang: 'pt-BR', ogLocale: 'pt_BR', prefix: '' },
  en: { dir: 'en', url: `${SITE}/en/`, htmlLang: 'en', ogLocale: 'en_US', prefix: '../' },
  es: { dir: 'es', url: `${SITE}/es/`, htmlLang: 'es', ogLocale: 'es_CL', prefix: '../' },
};

// Build-time only strings (structured data, social cards).
const SEO = {
  pt: {
    jobTitle: 'Engenheiro de Software Backend e Full-Stack',
    personDescription: 'Gabriel Gadelha da Silva é um Engenheiro de Software brasileiro, de Manaus, especializado em backend e full-stack com Python, Django, PHP, TypeScript, React e Angular. Tem experiência em APIs REST, ERPs financeiros e automação RPA em produção, é fundador da Colmeia Agência Digital e está disponível para trabalhar em Santiago, Chile (sem necessidade de patrocínio de visto, pelo Acordo de Residência do Mercosul) ou remoto.',
    keywords: 'Gabriel Gadelha, Gabriel Gadelha da Silva, engenheiro de software, desenvolvedor Python, desenvolvedor Django, desenvolvedor full-stack, backend, PHP, React, Angular, APIs REST, RPA, Playwright, Manaus, Chile, Santiago, remoto',
    ogImageAlt: 'Gabriel Gadelha — Engenheiro de Software Backend e Full-Stack, disponível no Chile',
  },
  en: {
    jobTitle: 'Backend & Full-Stack Software Engineer',
    personDescription: 'Gabriel Gadelha da Silva is a Brazilian Software Engineer from Manaus specializing in backend and full-stack development with Python, Django, PHP, TypeScript, React and Angular. He has production experience with REST APIs, financial ERPs and RPA automation, founded Colmeia Agência Digital, and is available to work in Santiago, Chile (no visa sponsorship needed under the Mercosur Residence Agreement) or remotely.',
    keywords: 'Gabriel Gadelha, Gabriel Gadelha da Silva, software engineer, Python developer, Django developer, full-stack developer, backend engineer, PHP, React, Angular, REST APIs, RPA, Playwright, Chile, Santiago, Brazil, remote',
    ogImageAlt: 'Gabriel Gadelha — Backend & Full-Stack Software Engineer, available in Chile',
  },
  es: {
    jobTitle: 'Ingeniero de Software Backend y Full-Stack',
    personDescription: 'Gabriel Gadelha da Silva es un Ingeniero de Software brasileño, de Manaos, especializado en backend y full-stack con Python, Django, PHP, TypeScript, React y Angular. Tiene experiencia en producción con APIs REST, ERPs financieros y automatización RPA, es fundador de Colmeia Agência Digital y está disponible para trabajar en Santiago de Chile (sin patrocinio de visa, por el Acuerdo de Residencia Mercosur) o de forma remota.',
    keywords: 'Gabriel Gadelha, Gabriel Gadelha da Silva, ingeniero de software, desarrollador Python, desarrollador Django, desarrollador full-stack, backend, PHP, React, Angular, APIs REST, RPA, Playwright, Santiago de Chile, Chile, trabajo remoto',
    ogImageAlt: 'Gabriel Gadelha — Ingeniero de Software Backend y Full-Stack, disponible en Chile',
  },
};

// ---------------------------------------------------------------------------

function loadTranslations() {
  const src = fs.readFileSync(path.join(ROOT, 'main.js'), 'utf8');
  const m = src.match(/const translations = (\{[\s\S]*?\n {2}\});/);
  if (!m) throw new Error('translations dictionary not found in main.js');
  return Function(`"use strict"; return (${m[1]});`)();
}

const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const stripTags = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

function hreflangPairs() {
  return [
    ['pt-BR', LANGS.pt.url],
    ['en', LANGS.en.url],
    ['es', LANGS.es.url],
    ['es-CL', LANGS.es.url],
    ['x-default', LANGS.en.url],
  ];
}

function jsonLd(lang, dict) {
  const L = LANGS[lang];
  const S = SEO[lang];
  const person = `${SITE}/#person`;
  const faq = [];
  for (let i = 1; dict[`faq.q${i}`]; i++) {
    faq.push({
      '@type': 'Question',
      name: stripTags(dict[`faq.q${i}`]),
      acceptedAnswer: { '@type': 'Answer', text: stripTags(dict[`faq.a${i}`]) },
    });
  }
  const manaus = { '@type': 'PostalAddress', addressLocality: 'Manaus', addressRegion: 'AM', addressCountry: 'BR' };
  const fametro = { '@type': 'CollegeOrUniversity', name: 'Centro Universitário FAMETRO', address: manaus };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'Gabriel Gadelha',
        inLanguage: ['pt-BR', 'en', 'es'],
        publisher: { '@id': person },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${L.url}#profilepage`,
        url: L.url,
        name: dict['meta.title'],
        description: dict['meta.description'],
        inLanguage: L.htmlLang,
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': person },
        mainEntity: { '@id': person },
        dateModified: TODAY,
        primaryImageOfPage: `${SITE}/assets/og-${lang}.jpg`,
      },
      {
        '@type': 'Person',
        '@id': person,
        name: 'Gabriel Gadelha da Silva',
        alternateName: ['Gabriel Gadelha', 'gabztoo'],
        givenName: 'Gabriel',
        familyName: 'Gadelha da Silva',
        jobTitle: S.jobTitle,
        description: S.personDescription,
        url: L.url,
        image: `${SITE}/assets/profile.jpg`,
        nationality: { '@type': 'Country', name: 'Brazil' },
        homeLocation: { '@type': 'Place', address: manaus },
        hasOccupation: {
          '@type': 'Occupation',
          name: S.jobTitle,
          occupationLocation: [{ '@type': 'City', name: 'Santiago, Chile' }, { '@type': 'Country', name: 'Chile' }],
          skills: 'Python, Django, Django REST Framework, FastAPI, PHP, TypeScript, React, Angular, PostgreSQL, MySQL, Docker, Playwright, RPA, REST APIs',
        },
        alumniOf: fametro,
        hasCredential: [
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', recognizedBy: fametro },
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certificate', name: 'SOC Analyst', recognizedBy: { '@type': 'Organization', name: 'IBSEC' } },
        ],
        worksFor: [{ '@type': 'Organization', name: 'IB Investimentos' }, { '@id': `${SITE}/#colmeia` }],
        knowsLanguage: [
          { '@type': 'Language', name: 'Portuguese', alternateName: 'pt' },
          { '@type': 'Language', name: 'Spanish', alternateName: 'es' },
          { '@type': 'Language', name: 'English', alternateName: 'en' },
        ],
        knowsAbout: ['Python', 'Django', 'Django REST Framework', 'FastAPI', 'PHP', 'TypeScript', 'JavaScript', 'React', 'Angular', 'PostgreSQL', 'MySQL', 'Docker', 'Linux', 'Nginx', 'Playwright', 'RPA', 'REST APIs', 'JWT', 'CI/CD', 'LLM APIs'],
        sameAs: ['https://github.com/gabztoo', 'https://www.linkedin.com/in/gabrielgadelha-dev'],
      },
      {
        '@type': 'Organization',
        '@id': `${SITE}/#colmeia`,
        name: 'Colmeia Agência Digital',
        url: 'https://colmeia-agencia-digital.vercel.app/',
        founder: { '@id': person },
      },
      { '@type': 'FAQPage', '@id': `${L.url}#faq`, inLanguage: L.htmlLang, mainEntity: faq },
    ],
  };
}

// Root URL only: send returning visitors (saved choice) or first-time visitors
// whose browser prefers EN/ES to their language page. Crawlers and link-preview
// bots are never redirected; each language is indexed at its own URL.
const ROOT_REDIRECT = `<script>
  (function () {
    try {
      if (location.protocol === 'file:' || /bot|crawl|spider|slurp|google|bing|duckduck|yandex|baidu|facebookexternalhit|linkedin|whatsapp|telegram|embed|preview|headless|lighthouse|gpt|claude|perplexity/i.test(navigator.userAgent)) return;
      if (/[?&]nolang\\b/.test(location.search)) return;
      var paths = { pt: '/', en: '/en/', es: '/es/' };
      var target = localStorage.getItem('gg-lang');
      if (!paths[target]) {
        var prefs = navigator.languages || [navigator.language || 'pt'];
        target = 'pt';
        for (var i = 0; i < prefs.length; i++) {
          var c = (prefs[i] || '').slice(0, 2).toLowerCase();
          if (paths[c]) { target = c; break; }
        }
      }
      if (target !== 'pt') location.replace(paths[target] + location.hash);
    } catch (e) { /* ignore */ }
  })();
  </script>`;

function headBlock(lang, dict) {
  const L = LANGS[lang];
  const S = SEO[lang];
  const p = L.prefix;
  const og = `${SITE}/assets/og-${lang}.jpg`;
  const alternates = ['pt_BR', 'en_US', 'es_CL', 'es_ES'].filter((a) => a !== L.ogLocale);
  const ld = JSON.stringify(jsonLd(lang, dict), null, 2).replace(/\n/g, '\n  ');
  const lines = [
    '<!-- seo:start (generated by scripts/build-i18n.js) -->',
    `<title>${dict['meta.title']}</title>`,
    `<meta name="description" content="${escAttr(dict['meta.description'])}">`,
    `<meta name="keywords" content="${escAttr(S.keywords)}">`,
    '<meta name="author" content="Gabriel Gadelha da Silva">',
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">',
    '<meta name="theme-color" content="#06070a">',
    `<link rel="canonical" href="${L.url}">`,
    ...hreflangPairs().map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${href}">`),
    `<link rel="alternate" type="text/plain" href="${SITE}/llms.txt" title="llms.txt">`,
    `<link rel="icon" href="${p}assets/favicon.svg" type="image/svg+xml">`,
    `<link rel="preload" as="image" href="${p}assets/profile.webp" fetchpriority="high">`,
    '',
    '<!-- Open Graph / Social Media -->',
    '<meta property="og:type" content="profile">',
    '<meta property="og:site_name" content="Gabriel Gadelha">',
    `<meta property="og:title" content="${escAttr(dict['meta.title'])}">`,
    `<meta property="og:description" content="${escAttr(dict['meta.description'])}">`,
    `<meta property="og:url" content="${L.url}">`,
    `<meta property="og:image" content="${og}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escAttr(S.ogImageAlt)}">`,
    `<meta property="og:locale" content="${L.ogLocale}">`,
    ...alternates.map((a) => `<meta property="og:locale:alternate" content="${a}">`),
    '<meta property="profile:first_name" content="Gabriel">',
    '<meta property="profile:last_name" content="Gadelha da Silva">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escAttr(dict['meta.title'])}">`,
    `<meta name="twitter:description" content="${escAttr(dict['meta.description'])}">`,
    `<meta name="twitter:image" content="${og}">`,
    `<meta name="twitter:image:alt" content="${escAttr(S.ogImageAlt)}">`,
    '',
    '<!-- Structured Data (schema.org) -->',
    `<script type="application/ld+json">\n  ${ld}\n  </script>`,
  ];
  if (lang === 'pt') lines.push(ROOT_REDIRECT);
  lines.push('<!-- seo:end -->');
  return lines.map((l) => (l ? `  ${l}` : '')).join('\n');
}

function fillTexts(html, dict, lang) {
  const missing = new Set();
  html = html.replace(/(<(\w+)\b[^>]*\bdata-i18n="([\w.]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (all, open, _tag, key, _inner, close) => {
    if (dict[key] === undefined) { missing.add(key); return all; }
    return open + dict[key] + close;
  });
  html = html.replace(/<[^>]*\bdata-i18n-placeholder="([\w.]+)"[^>]*>/g, (tagHtml, key) => {
    if (dict[key] === undefined) { missing.add(key); return tagHtml; }
    return tagHtml.replace(/placeholder="[^"]*"/, `placeholder="${escAttr(dict[key])}"`);
  });
  if (missing.size) throw new Error(`[${lang}] missing translations: ${[...missing].join(', ')}`);
  return html;
}

function setLangSwitcher(html, lang) {
  return html.replace(/<a class="lang-btn(?: active)?" data-lang="(\w+)"([^>]*?)(?: aria-current="page")?>/g, (_m, code, rest) => {
    const active = code === lang;
    return `<a class="lang-btn${active ? ' active' : ''}" data-lang="${code}"${rest}${active ? ' aria-current="page"' : ''}>`;
  });
}

// Relative asset URLs need "../" in the /en/ and /es/ pages.
function prefixAssets(html, prefix) {
  if (!prefix) return html;
  return html.replace(/(\s(?:src|href)=")(?!https?:|mailto:|tel:|#|\/|data:)([^"]+)"/g, (_m, attr, url) => `${attr}${prefix}${url}"`);
}

function build() {
  const translations = loadTranslations();
  const source = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const SEO_RE = / {2}<!-- seo:start[\s\S]*?<!-- seo:end -->/;
  if (!SEO_RE.test(source)) throw new Error('seo markers missing in index.html');

  for (const [lang, L] of Object.entries(LANGS)) {
    const dict = translations[lang];
    let html = source.replace(SEO_RE, '@@SEO_BLOCK@@');
    html = html.replace(/<html lang="[^"]*"/, `<html lang="${L.htmlLang}"`);
    html = fillTexts(html, dict, lang);
    html = setLangSwitcher(html, lang);
    html = prefixAssets(html, L.prefix);
    html = html.replace('@@SEO_BLOCK@@', () => headBlock(lang, dict));
    const outDir = path.join(ROOT, L.dir);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
    console.log('wrote', path.join(L.dir, 'index.html'));
  }

  const alt = hreflangPairs().map(([hl, href]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${href}"/>`).join('\n');
  const pages = Object.values(LANGS).map((L) => `  <url>\n    <loc>${L.url}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${L.dir ? '0.9' : '1.0'}</priority>\n${alt}\n  </url>`);
  const files = ['llms.txt', 'assets/cv-pt.pdf', 'assets/cv-en.pdf', 'assets/cv-es.pdf']
    .map((f) => `  <url>\n    <loc>${SITE}/${f}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>0.6</priority>\n  </url>`);
  fs.writeFileSync(
    path.join(ROOT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[...pages, ...files].join('\n')}\n</urlset>\n`,
  );
  console.log('wrote sitemap.xml');
}

build();
