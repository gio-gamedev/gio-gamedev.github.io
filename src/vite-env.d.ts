/// <reference types="vite/client" />

/** ISO timestamp injected at build time (see vite.config.ts). */
declare const __BUILD_DATE__: string;

/** Whether the "QA process" page is public (see vite.config.ts). */
declare const __SHOW_PRACTICE__: boolean;

/** Unfinished examples of the "QA process" page: dev server and `npm run build:drafts` only. */
declare const __SHOW_DRAFTS__: boolean;
