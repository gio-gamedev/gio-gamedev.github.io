import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { Lang } from './content/types';
import { LanguageProvider } from './i18n/LanguageContext';
import type { Page } from './i18n/routes';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';
import PracticePage from './pages/PracticePage';

export { SITE_URL } from './content/site';
export { qaYears } from './content/stats';
export { llmsTxt, resumeJson } from './machine';
export { headTags } from './seo';
export { gameCount } from './content/projects';
/** The prerender skips the "QA process" page while it is hidden. */
export const showPractice = __SHOW_PRACTICE__;

const pages = { home: HomePage, practice: PracticePage, projects: GalleryPage };

/** Used by scripts/prerender.mjs to write one static page per language and page. */
export function render(lang: Lang, page: Page): string {
  const Content = pages[page];
  return renderToString(
    <StrictMode>
      <LanguageProvider lang={lang} page={page}>
        <App>
          <Content />
        </App>
      </LanguageProvider>
    </StrictMode>,
  );
}
