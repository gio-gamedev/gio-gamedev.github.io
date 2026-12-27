import { certificates, education, efset, languageList, profile, recognition, skills } from './content/profile';
import { projectName, projects } from './content/projects';
import { SITE_URL } from './content/site';
import { qaYears } from './content/stats';
import type { Lang } from './content/types';
import { meta } from './content/meta';
import type { Page } from './i18n/routes';

export { SITE_URL };

const pageUrl: Record<Page, Record<Lang, string>> = {
  home: { en: `${SITE_URL}/`, pt: `${SITE_URL}/pt/` },
  practice: { en: `${SITE_URL}/qa-process/`, pt: `${SITE_URL}/pt/processo-de-qa/` },
  projects: { en: `${SITE_URL}/projects/`, pt: `${SITE_URL}/pt/projetos/` },
};
const ogLocale: Record<Lang, string> = { en: 'en_US', pt: 'pt_BR' };
const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Structured data about Giovanni that search engines and screening tools read without parsing the layout. */
function person(lang: Lang, description: string) {
  return {
    '@type': 'Person',
    name: profile.name,
    alternateName: [profile.shortName, 'Giovanni S. Mariano'],
    jobTitle: meta.jobTitle[lang],
    description,
    url: pageUrl.home[lang],
    image: `${SITE_URL}/avatar.webp`,
    email: `mailto:${profile.links.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Santo Antônio da Platina',
      addressRegion: 'PR',
      addressCountry: 'BR',
    },
    worksFor: { '@type': 'Organization', name: 'Hermit Crab Game Studio' },
    hasOccupation: {
      '@type': 'Occupation',
      name: profile.title.en,
      occupationLocation: { '@type': 'Country', name: 'Brazil' },
      skills: [...new Set(skills.flatMap((group) => group.items.en))].join(', '),
    },
    alumniOf: education.map((item) => ({ '@type': 'EducationalOrganization', name: item.institution })),
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: `${efset.name.en} — ${efset.level}`,
        recognizedBy: { '@type': 'Organization', name: efset.issuer },
        url: efset.verify,
      },
      ...certificates.map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: c.name.en,
        recognizedBy: { '@type': 'Organization', name: c.issuer },
      })),
    ],
    award: `${recognition.result.en} — ${recognition.event} ${recognition.year} (team award)`,
    knowsAbout: [
      'Game QA',
      'Game testing',
      'Quality assurance',
      'Manual testing',
      'Regression testing',
      'Test cases',
      'Bug reporting',
      'Roblox',
      'Fortnite (UEFN)',
      'The Sandbox',
      'Mobile games',
      'Game porting',
      'Platform compliance',
      'Release validation',
    ],
    knowsLanguage: languageList.map((l) => ({ '@type': 'Language', name: l.name.en, alternateName: l.code })),
    sameAs: [profile.links.linkedin, profile.links.github],
  };
}

/** <head> tags for one page in one language: meta, Open Graph, hreflang and schema.org data. */
export function headTags(lang: Lang, page: Page = 'home'): { htmlLang: string; tags: string } {
  const other: Lang = lang === 'en' ? 'pt' : 'en';
  const url = pageUrl[page][lang];
  const [rawTitle, description] = {
    home: [meta.title[lang], meta.description[lang](qaYears)],
    practice: [meta.practiceTitle[lang], meta.practiceDescription[lang]],
    projects: [meta.galleryTitle[lang], meta.galleryDescription[lang](projects.length)],
  }[page];
  // What the page lists, for the structured data; the practice page has no list of its own.
  const items = {
    home: [],
    practice: [],
    projects: projects.map((p) => ({ name: projectName(p, lang), url: p.links?.[0] })),
  }[page];
  const title = escapeHtml(rawTitle);

  const data =
    page === 'home'
      ? {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url,
          inLanguage: htmlLang[lang],
          dateModified: __BUILD_DATE__,
          mainEntity: person(lang, description),
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: rawTitle,
          url,
          inLanguage: htmlLang[lang],
          dateModified: __BUILD_DATE__,
          description,
          about: { '@type': 'Person', name: profile.name, url: pageUrl.home[lang] },
          ...(items.length > 0 && {
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: items.length,
              itemListElement: items.map((item, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: item.name,
                ...(item.url ? { url: item.url } : {}),
              })),
            },
          }),
        };

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="en" href="${pageUrl[page].en}" />`,
    `<link rel="alternate" hreflang="pt-BR" href="${pageUrl[page].pt}" />`,
    `<link rel="alternate" hreflang="x-default" href="${pageUrl[page].en}" />`,
    `<link rel="alternate" type="application/json" href="${SITE_URL}/resume.json" title="JSON Resume" />`,
    `<link rel="alternate" type="text/plain" href="${SITE_URL}/llms.txt" title="Profile in plain text" />`,
    `<meta property="og:type" content="${page === 'home' ? 'profile' : 'website'}" />`,
    `<meta property="og:site_name" content="${escapeHtml(profile.name)} — ${escapeHtml(meta.jobTitle[lang])}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:locale" content="${ogLocale[lang]}" />`,
    `<meta property="og:locale:alternate" content="${ogLocale[other]}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt[lang])}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
  ];

  return { htmlLang: htmlLang[lang], tags: tags.join('\n    ') };
}
