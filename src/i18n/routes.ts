import type { Lang } from '../content/types';

export type Page = 'home' | 'practice' | 'projects';

const base = import.meta.env.BASE_URL;

/** Every page is prerendered once per language: EN at the root, PT under /pt/. */
const paths: Record<Lang, Record<Page, string>> = {
  en: { home: base, practice: `${base}qa-process/`, projects: `${base}projects/` },
  pt: {
    home: `${base}pt/`,
    practice: `${base}pt/processo-de-qa/`,
    projects: `${base}pt/projetos/`,
  },
};

export const pagePath = (lang: Lang, page: Page) => paths[lang][page];

export const langPath: Record<Lang, string> = { en: paths.en.home, pt: paths.pt.home };

export function routeFromPath(pathname: string): { lang: Lang; page: Page } {
  const lang: Lang = pathname.startsWith(paths.pt.home) ? 'pt' : 'en';
  const page = (['practice', 'projects'] as const).find((p) => pathname.startsWith(paths[lang][p])) ?? 'home';
  return { lang, page };
}
