import { identity } from './identity';
import { appCount, gameCount } from './projects';
import type { L } from './types';

const NAME = identity.name;

/** Page titles and descriptions. Only used while prerendering, so they never reach the browser. */
export const meta = {
  // The job title stays in English on both versions; the Portuguese description carries the local
  // wording as well, so a search in Portuguese still matches.
  title: {
    en: `${NAME} | Game QA Analyst`,
    pt: `${NAME} | Game QA Analyst`,
  },
  description: {
    en: (years: number) =>
      `Game QA Analyst with ${years} years in game studios and ${gameCount} games tested on Roblox, Fortnite (UEFN), The Sandbox, mobile and PC. Projects and resume.`,
    pt: (years: number) =>
      `Analista de QA de jogos com ${years} anos em estúdios e ${gameCount} jogos testados em Roblox, Fortnite (UEFN), The Sandbox, mobile e PC. Projetos e currículo.`,
  },
  galleryTitle: {
    en: `Game QA projects | ${NAME}`,
    pt: `Projetos de QA de jogos | ${NAME}`,
  },
  galleryDescription: {
    en: (n: number) =>
      `The ${n} titles Giovanni Mariano tested as a QA analyst (${gameCount} games and ${appCount} web apps), by platform: Roblox, Fortnite, The Sandbox, mobile, PC and ports.`,
    pt: (n: number) =>
      `Os ${n} títulos que Giovanni Mariano testou como analista de QA (${gameCount} jogos e ${appCount} aplicações web), por plataforma: Roblox, Fortnite, The Sandbox, mobile, PC e portes.`,
  },
  practiceTitle: { en: `Game QA process | ${NAME}`, pt: `Processo de QA de jogos | ${NAME}` },
  practiceDescription: {
    en: `How Giovanni Mariano tests games: bug reports, test cases, regression, multiplayer, economy, mobile, performance and AI, with real cases.`,
    pt: `Como Giovanni Mariano testa jogos: bug reports, casos de teste, regressão, multiplayer, economia, mobile, performance e IA, com casos reais.`,
  },
  jobTitle: { en: 'Game QA Analyst', pt: 'Game QA Analyst' },
  ogImageAlt: {
    en: `${NAME} — Game QA portfolio`,
    pt: `${NAME} — portfólio de QA de jogos`,
  },
} satisfies Record<string, L<unknown>>;
