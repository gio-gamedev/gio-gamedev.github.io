import { covers, type CoverArt } from './covers';
import { reach, type Reach } from './reach';
import type { L, Lang } from './types';

// Sources: the Notion "Project Index" (the old portfolio, retired on 18/09/2026 — that page now only
// signposts this site, so this file is the catalog of record), the Hermit Crab catalog (images/, not
// in git; FC Barcelona Moments left out on purpose), the public portfolio of Gabriel Budzinski (game
// designer on the same projects), fortnite.gg, the app stores and Giovanni's own project list.

export type Category = 'Roblox' | 'Fortnite/UEFN' | 'The Sandbox' | 'Mobile' | 'Steam' | 'Publishing' | 'Applications';

export type Testing =
  | 'Functional'
  | 'Regression'
  | 'Exploratory'
  | 'Gameplay'
  | 'UX'
  | 'FTUE'
  | 'Multiplayer'
  | 'Accessibility'
  | 'Localization'
  | 'Compatibility'
  | 'Performance'
  | 'Stereo3D'
  | 'Compliance';

/** Storefronts a game was ported or released to through a partner. */
export type Port = 'Gameloft' | 'Lume Pad' | 'CrazyGames';

/**
 * What sets a title apart from the others of its platform, only where confirmed.
 */
export type Flag = 'Branded IP' | 'LiveOps';

export type Project = {
  /** A plain string when the title is the same in both languages. */
  name: string | L;
  /** Former title of the same game. */
  aka?: string;
  category: Category;
  platforms: string[];
  testing: Testing[];
  /** Where Giovanni worked on it. Omitted means Hermit Crab Game Studio. */
  studio?: 'Space Bit Games';
  /** Original developer of a ported or partner-published game. */
  origin?: string;
  /** Partner storefronts; these also list the game under Publishing. */
  ports?: Port[];
  /** Featured projects: the product and platform, in one line. */
  context?: L;
  /** Featured projects: two or three short points on what Giovanni did, from confirmed facts only. */
  contribution?: L<string[]>;
  /** Featured projects: the full QA scope, shown in the details dialog (see ProjectDetails). */
  detail?: L<string[]>;
  /** Featured projects: the platform or store rules checked, on their own line (see ProjectCard). */
  compliance?: L;
  /** Mini case-study projects only: one line on the QA challenge and one on the outcome. */
  caseStudy?: { challenge: L; result: L };
  /** Traits the platform's typical scope does not already cover. */
  flags?: Flag[];
  /** Public page of the product for the featured card, when it is not the first store link. */
  page?: string;
  /** Release status, such as a demo. */
  status?: L;
  /** Store or play links, main one first. */
  links?: string[];
  /** Public downloads, visits, players or minutes, from src/content/reach.ts. */
  reach?: Reach[];
};

export const DEFAULT_STUDIO = 'Hermit Crab Game Studio';

/** In the order of the catalog: the platforms most game QA roles ask for come first. */
export const categories: Category[] = ['Mobile', 'Steam', 'Roblox', 'Fortnite/UEFN', 'The Sandbox', 'Publishing', 'Applications'];

export const categoryInfo: Record<Category, { label: L }> = {
  Roblox: { label: { en: 'Roblox', pt: 'Roblox' } },
  'Fortnite/UEFN': { label: { en: 'Fortnite/UEFN', pt: 'Fortnite/UEFN' } },
  'The Sandbox': { label: { en: 'The Sandbox', pt: 'The Sandbox' } },
  Mobile: { label: { en: 'Mobile', pt: 'Mobile' } },
  Steam: { label: { en: 'PC/Steam', pt: 'PC/Steam' } },
  Publishing: { label: { en: 'Publishing and ports', pt: 'Publicação e portes' } },
  Applications: { label: { en: 'Applications', pt: 'Aplicações' } },
};

/** One line of context for categories that need it. */
export const categoryNote: Partial<Record<Category, L>> = {
  Roblox: {
    en: 'Many are brand experiences, so I also check the brand guidelines and the approved content.',
    pt: 'Muitas são experiências de marcas, por isso também confiro as diretrizes da marca e o conteúdo aprovado.',
  },
  'The Sandbox': {
    en: 'Several are for licensed IPs, with requirements from the brand and from the platform.',
    pt: 'Várias são de IPs licenciadas, com requisitos da marca e da plataforma.',
  },
  Publishing: {
    en: 'Games adapted for Gameloft (carrier stores) and for the Lume Pad 3D tablets. I compare them with the original and check the 3D effect, the controls and the partner’s requirements.',
    pt: 'Jogos adaptados para a Gameloft (lojas de operadoras) e para os tablets 3D Lume Pad. Comparo com o original e confiro o efeito 3D, os controles e os requisitos do parceiro.',
  },
  Applications: {
    en: 'Club editions of the eClub benefits platform, plus prediction pools for tournaments.',
    pt: 'Versões da plataforma de benefícios eClub feitas para clubes, além de bolões de torneios.',
  },
};

export const testingLabels: Record<Testing, L> = {
  Functional: { en: 'Functional', pt: 'Funcional' },
  Regression: { en: 'Regression', pt: 'Regressão' },
  Exploratory: { en: 'Exploratory', pt: 'Exploratório' },
  Gameplay: { en: 'Gameplay', pt: 'Gameplay' },
  UX: { en: 'UX', pt: 'UX' },
  FTUE: { en: 'FTUE', pt: 'FTUE' },
  Multiplayer: { en: 'Multiplayer', pt: 'Multiplayer' },
  Accessibility: { en: 'Accessibility', pt: 'Acessibilidade' },
  Localization: { en: 'Localization', pt: 'Localização' },
  Compatibility: { en: 'Compatibility', pt: 'Compatibilidade' },
  Performance: { en: 'Performance', pt: 'Performance' },
  Stereo3D: { en: '3D display', pt: 'Efeito 3D' },
  Compliance: { en: 'Compliance', pt: 'Compliance' },
};

/**
 * The QA scope that applies to every title of a platform, stated once for the category instead of
 * repeated on each card. A title only carries a testing type beyond this list when it is confirmed
 * for that title, and the catalog shows the difference as a badge.
 */
export const categoryScope: Record<Category, Testing[]> = {
  Roblox: ['Functional', 'Regression', 'Gameplay', 'Exploratory', 'Multiplayer', 'UX', 'FTUE', 'Compliance'],
  'Fortnite/UEFN': ['Functional', 'Regression', 'Gameplay', 'Exploratory', 'Multiplayer', 'UX', 'FTUE', 'Compliance'],
  // Not every experience here has multiplayer, so it is not part of the typical scope.
  'The Sandbox': ['Functional', 'Regression', 'Gameplay', 'Exploratory', 'UX', 'Compliance'],
  // The 3D effect belongs to the Lume Pad ports, not to mobile in general.
  Mobile: ['Functional', 'Regression', 'Gameplay', 'Exploratory', 'Compatibility', 'Performance', 'UX', 'Compliance'],
  Steam: ['Functional', 'Regression', 'Gameplay', 'Exploratory', 'Compatibility', 'Performance', 'UX', 'FTUE'],
  Publishing: ['Functional', 'Regression', 'Compatibility', 'Performance', 'Compliance'],
  Applications: ['Functional', 'Regression', 'Exploratory', 'UX', 'Compatibility'],
};

const defaults: Record<Category, Pick<Project, 'platforms' | 'testing'>> = {
  Roblox: { platforms: ['Roblox'], testing: categoryScope.Roblox },
  'Fortnite/UEFN': { platforms: ['Fortnite'], testing: categoryScope['Fortnite/UEFN'] },
  'The Sandbox': { platforms: ['Web3'], testing: categoryScope['The Sandbox'] },
  Mobile: { platforms: ['iOS', 'Android'], testing: categoryScope.Mobile },
  Steam: { platforms: ['PC', 'Steam'], testing: categoryScope.Steam },
  Publishing: { platforms: [], testing: categoryScope.Publishing },
  Applications: { platforms: ['Web'], testing: categoryScope.Applications },
};

/** True when the platform heading already says where the title runs. */
export const samePlatforms = (project: Project) =>
  project.platforms.join() === defaults[project.category].platforms.join();

/** The English title doubles as the project's key (featured order, reach figures, cover file). */
export const projectKey = (project: Project) => (typeof project.name === 'string' ? project.name : project.name.en);
export const projectName = (project: Project, lang: Lang) =>
  typeof project.name === 'string' ? project.name : project.name[lang];

/** Must match the cover import script and the asset package folder names. */
export const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const projectSlug = (project: Project) => slugify(projectKey(project));

/** Cover art from the generated src/content/covers.ts; undefined while the title has no confirmed image. */
export const coverOf = (project: Project): CoverArt | undefined => covers[projectSlug(project)];

const p = (name: string | L, category: Category, extra: Partial<Project> = {}): Project => {
  const key = typeof name === 'string' ? name : name.en;
  return { name, category, ...defaults[category], reach: reach[key], ...extra };
};

const roblox = (id: string) => `https://www.roblox.com/games/${id}`;
const fortnite = (code: string) => `https://www.fortnite.com/@hermitcrab/${code}`;
const play = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;
// Apple sends a plain /app/id… to the visitor's own store; two titles are published only in Brazil,
// and for those the generic address answers 404, so they carry the /br/ path (checked 2026-09-15).
const appStore = (id: string, region = '') => `https://apps.apple.com/${region}app/id${id}`;

// Gameloft publishes to carrier stores, from low-end handsets upwards, under strict release rules.
const portTesting: Testing[] = ['Functional', 'Regression', 'Compatibility', 'Performance', 'Compliance'];
// The Lume Pad port adds the 3D effect, the controls and parity with the original build.
const lumePadTesting: Testing[] = [
  'Functional',
  'Regression',
  'Exploratory',
  'Compatibility',
  'Performance',
  'Stereo3D',
  'Compliance',
];

/** Ported to carrier (telco) stores through Gameloft. */
const gameloft = (name: string, origin: string) =>
  p(name, 'Publishing', { platforms: ['Gameloft (telco)'], ports: ['Gameloft'], testing: portTesting, origin });

/** Ported to Leia's Lume Pad 1 and 2 3D tablets. */
const lumePad = (name: string, origin?: string) =>
  p(name, 'Publishing', { platforms: ['Lume Pad 3D'], ports: ['Lume Pad'], testing: lumePadTesting, origin });

/** Ported to both. */
const bothPorts = (name: string, origin: string) =>
  p(name, 'Publishing', {
    platforms: ['Gameloft (telco)', 'Lume Pad 3D'],
    ports: ['Gameloft', 'Lume Pad'],
    testing: [...new Set([...portTesting, ...lumePadTesting])],
    origin,
  });

export const projects: Project[] = [
  // Roblox
  p({ en: 'CAIXA Universe', pt: 'Universo CAIXA' }, 'Roblox', {
    links: [roblox('131872423586473')],
    flags: ['Branded IP'],
  }),
  // The Roblox page (86365208170090) showed "Title Unavailable" on 2026-09-15; the project page of
  // a programmer on the same team documents the game for Hermit Crab Game Studio.
  p('Pro Kick Simulator', 'Roblox', {
    links: ['https://www.joaofelipe.com.br/games/pro-kick-simulator/'],
    flags: ['LiveOps'],
    context: {
      en: 'Football training simulator on Roblox, built from scratch by the studio, with training mechanics, progression and multiplayer.',
      pt: 'Simulador de treino de futebol no Roblox, criado do zero pelo estúdio, com mecânicas de treino, progressão e multiplayer.',
    },
    contribution: {
      en: [
        'QA through development, launch and post-launch LiveOps',
        'Gameplay, progression and multiplayer testing on every new feature, followed by regression and exploratory testing',
        'Bugs investigated and tracked to the fix, including the ones reported by players',
      ],
      pt: [
        'QA no desenvolvimento, no lançamento e na fase de LiveOps',
        'Testes de gameplay, progressão e multiplayer a cada feature nova, seguidos de testes de regressão e exploratórios',
        'Bugs investigados e acompanhados até a correção, incluindo os relatados pelos jogadores',
      ],
    },
    detail: {
      en: [
        'Testing of new training mechanics as they were built, followed by regression on what already worked',
        'Progression and in-game economy checked against the design',
        'Multiplayer sessions tested with several players in the same server',
        'Exploratory testing around training drills and session flow',
        'UX and FTUE assessed for players new to the game',
        'Roblox platform requirements checked before each release',
        'Validation of updates and new content during LiveOps',
        'Bugs documented with steps, expected and actual results, severity and evidence',
        'Issues reported by the community reproduced, investigated and retested after the fix',
        'Quality feedback and improvement suggestions shared with development and production',
      ],
      pt: [
        'Testes das novas mecânicas de treino conforme ficavam prontas, seguidos de regressão no que já funcionava',
        'Progressão e economia do jogo conferidas com base no design',
        'Sessões multiplayer testadas com vários jogadores no mesmo servidor',
        'Testes exploratórios nos treinos e no fluxo das sessões',
        'Avaliação de UX e FTUE para quem está começando no jogo',
        'Requisitos da plataforma Roblox conferidos antes de cada publicação',
        'Validação de atualizações e conteúdos novos em LiveOps',
        'Bugs documentados com passos, resultado esperado e obtido, severidade e evidências',
        'Problemas relatados pela comunidade reproduzidos, investigados e retestados depois da correção',
        'Feedback de qualidade e sugestões de melhoria levados ao desenvolvimento e à produção',
      ],
    },
    compliance: { en: 'Roblox platform requirements', pt: 'Requisitos da plataforma Roblox' },
    caseStudy: {
      challenge: {
        en: "Follow the game from early development into LiveOps, also paying attention to the issues reported by players.",
        pt: "Acompanhar o jogo do início do desenvolvimento até o LiveOps, com atenção também aos problemas relatados pelos jogadores.",
      },
      result: {
        en: "Over 1.1M visits on Roblox. The issues reported by the community were reproduced, fixed and verified with each update.",
        pt: "Mais de 1,1 milhão de visitas no Roblox. Os problemas relatados pela comunidade foram reproduzidos, corrigidos e validados a cada atualização.",
      },
    },
  }),
  p('Corrida do Galo', 'Roblox', { links: [roblox('95423176261993')], flags: ['Branded IP'] }),
  p({ en: 'Goal Clash', pt: 'Batalha de Gols' }, 'Roblox', {
    links: [roblox('81332944567096')],
    flags: ['Branded IP'],
  }),
  p('Desafio MotoChefe', 'Roblox', { links: [roblox('101653923117064')], flags: ['Branded IP'] }),
  p({ en: 'Vasco Universe', pt: 'Universo Vasco' }, 'Roblox', {
    links: [roblox('130899415272734')],
    flags: ['Branded IP'],
  }),
  p({ en: 'Grêmio Universe', pt: 'Universo Grêmio' }, 'Roblox', {
    links: [roblox('82710341117097')],
    flags: ['Branded IP'],
  }),
  p('Ginga no Gelo', 'Roblox', { links: [roblox('93759862621077')], flags: ['Branded IP'] }),
  p('Obby Difícil Sports Land – Parkour do Ginga', 'Roblox', {
    links: [roblox('18220182918')],
    flags: ['Branded IP'],
  }),
  p('Sports Land: Parque do Ginga', 'Roblox', { flags: ['Branded IP'] }),
  p('Os Chocolix', 'Roblox', { flags: ['Branded IP'] }),
  p('Push Players for a Pet', 'Roblox'),
  // Launch announcement by the partner (the image comes from the same post).
  p("Mimi's Dream Builders!", 'Roblox', {
    flags: ['Branded IP'],
    links: [
      'https://getprosperouskids.com/post/empowering-the-next-generation-smobler-partners-with-prosperous-kids-to-launch-mimi-s-dream-builders-on-roblox',
    ],
  }),

  // Fortnite / UEFN
  p('Tuning Cars Tycoon', 'Fortnite/UEFN', { links: [fortnite('5473-4322-7315')] }),
  p('Football Tycoon (Soccer Tycoon)', 'Fortnite/UEFN', {
    links: [fortnite('8773-9657-5309')],
    flags: ['LiveOps'],
    context: {
      en: 'Football management island in Fortnite, built in UEFN. Players earn money, grow their club and play with other people.',
      pt: 'Ilha de gestão de futebol no Fortnite, feita no UEFN. O jogador ganha dinheiro, evolui o clube e joga com outras pessoas.',
    },
    contribution: {
      en: [
        'QA from the early development of the island through every content update',
        'Progression, in-game economy and multiplayer testing on each feature',
        'Fortnite publishing requirements checked before each update went live',
      ],
      pt: [
        'QA desde o início do desenvolvimento da ilha e em cada atualização de conteúdo',
        'Testes de progressão, economia e multiplayer em cada feature',
        'Requisitos de publicação do Fortnite conferidos antes de cada atualização ir ao ar',
      ],
    },
    detail: {
      en: [
        'Gameplay and feature testing during development, in UEFN and in the published island',
        'Progression and in-game economy tested to find balance problems and points where the player got stuck',
        'Multiplayer sessions tested with several players at once',
        'Regression on the whole island with every update',
        'Exploratory testing of new mechanics and edge cases',
        'UX and FTUE reviewed so that new players understand the game without help',
        'Update and LiveOps validation, including content published on a schedule',
        'Fortnite publishing requirements checked before release',
        'Bugs documented and tracked, and the fixes verified',
        'Quality feedback and improvement suggestions discussed with the team during development and fixing',
      ],
      pt: [
        'Testes de gameplay e de features durante o desenvolvimento, no UEFN e na ilha publicada',
        'Progressão e economia testadas para encontrar problemas de balanceamento e pontos em que o jogador ficava travado',
        'Sessões multiplayer testadas com vários jogadores simultâneos',
        'Regressão na ilha inteira a cada atualização',
        'Testes exploratórios nas mecânicas novas e em situações incomuns',
        'UX e FTUE avaliadas para que novos jogadores entendam o jogo sem ajuda',
        'Validação de atualizações e de LiveOps, incluindo conteúdos com data marcada',
        'Requisitos de publicação do Fortnite conferidos antes do lançamento',
        'Bugs documentados e acompanhados, com as correções validadas',
        'Feedback de qualidade e sugestões de melhoria discutidos com o time durante o desenvolvimento e as correções',
      ],
    },
    compliance: { en: 'Fortnite publishing requirements', pt: 'Requisitos de publicação do Fortnite' },
    caseStudy: {
      challenge: {
        en: "Test money, prices and club growth so that the economy stayed balanced, without blocking the player or making the game too easy.",
        pt: "Testar dinheiro, preços e evolução do clube para manter a economia equilibrada, sem travar o jogador nem facilitar demais.",
      },
      result: {
        en: "Over 110M minutes played and a peak of 18,000 concurrent players. The Fortnite publishing requirements were checked before every update.",
        pt: "Mais de 110 milhões de minutos jogados e pico de 18 mil jogadores simultâneos. Os requisitos de publicação do Fortnite foram conferidos antes de cada atualização ir ao ar.",
      },
    },
  }),
  p('World Soccer Tycoon', 'Fortnite/UEFN', { links: [fortnite('8861-6784-3687')] }),
  p('Skate Tycoon', 'Fortnite/UEFN', { links: [fortnite('0543-1357-2916')] }),
  p('Surf Tycoon', 'Fortnite/UEFN', { links: [fortnite('3286-6093-6738')] }),
  p('Baseball Tycoon', 'Fortnite/UEFN', { links: [fortnite('0752-0223-8137')] }),
  p('Soccer Team Tycoon', 'Fortnite/UEFN', { links: [fortnite('1701-7859-9582')] }),
  p('Football Tycoon 2', 'Fortnite/UEFN', { links: [fortnite('6081-4755-9263')] }),
  p('Football Tycoon 3', 'Fortnite/UEFN', { links: [fortnite('4492-8138-9875')] }),
  p('Football Goal Tycoon', 'Fortnite/UEFN', { links: [fortnite('4600-2680-7823')] }),
  p('American Football Tycoon', 'Fortnite/UEFN', { links: [fortnite('3737-8784-3421')] }),
  p('Volley Tycoon', 'Fortnite/UEFN', { links: [fortnite('7312-6745-4746')] }),
  p('Ice Hockey Tycoon', 'Fortnite/UEFN', { links: [fortnite('7474-2891-9022')] }),
  p('Skate Trick Simulator', 'Fortnite/UEFN', { links: [fortnite('7178-9189-3451')] }),
  p('Sports OnlyUp', 'Fortnite/UEFN', { links: [fortnite('7780-8097-0083')] }),
  p('Street Champions', 'Fortnite/UEFN', { links: [fortnite('0178-0443-6758')] }),
  p('Red vs. Blue - Paintball', 'Fortnite/UEFN', { links: [fortnite('6571-7622-8921')] }),
  p('Prop Hunt - Rio', 'Fortnite/UEFN', { links: [fortnite('9234-4701-5715')] }),
  // Same island as the former "Island Defense" (confirmed by Giovanni).
  p('Coconuts vs Pirates', 'Fortnite/UEFN', { aka: 'Island Defense', links: [fortnite('0534-2548-0763')] }),

  // The Sandbox
  p('The Walking Dead: Through the Tower', 'The Sandbox', {
    flags: ['Branded IP'],
    context: {
      en: 'Licensed The Walking Dead experience in The Sandbox. The player makes their way through a voxel tower, built under the rules of the IP.',
      pt: 'Experiência licenciada de The Walking Dead no The Sandbox. O jogador percorre uma torre em voxel, criada dentro das regras da IP.',
    },
    contribution: {
      en: [
        'Gameplay and UX testing from the entrance of the tower to the end of the experience',
        'Exploratory and regression testing, with bugs documented and the fixes verified',
        'The Sandbox rules and the licensed IP requirements checked',
      ],
      pt: [
        'Testes de gameplay e UX da entrada da torre até o fim da experiência',
        'Testes exploratórios e de regressão, com bugs documentados e correções validadas',
        'Regras do The Sandbox e requisitos da IP licenciada conferidos',
      ],
    },
    detail: {
      en: [
        'Gameplay and progression flow through the tower, step by step',
        'UX assessed at the points where players could get confused or stuck',
        'Exploratory testing of the level design and the edges of the map',
        'Regression passes after each round of fixes',
        'Bugs identified, documented and tracked to their fix',
        'The Sandbox platform requirements for publishing an experience',
        'Characters, names, art and approved content of the licensed IP',
      ],
      pt: [
        'Gameplay e progressão pela torre, etapa por etapa',
        'Avaliação de UX nos pontos em que o jogador podia se confundir ou travar',
        'Testes exploratórios no level design e nos limites do cenário',
        'Regressão a cada rodada de correções',
        'Bugs identificados, documentados e acompanhados até a correção',
        'Requisitos da plataforma The Sandbox para publicar uma experiência',
        'Personagens, nomes, arte e conteúdo aprovado da IP licenciada',
      ],
    },
    compliance: {
      en: 'The Sandbox platform requirements and the licensed IP guidelines',
      pt: 'Requisitos da plataforma The Sandbox e diretrizes da IP licenciada',
    },
    // The experience is no longer live; the game's wiki documents it.
    page: 'https://walkingdead.fandom.com/wiki/The_Walking_Dead:_The_Sandbox',
  }),
  p('Stonebridge — Dungeon Siege', 'The Sandbox', { flags: ['Branded IP'] }),
  p('Maradona: Ascension', 'The Sandbox', { flags: ['Branded IP'] }),
  p('Jamiroquai — Escape the Insanity', 'The Sandbox', {
    flags: ['Branded IP'],
    links: [
      'https://www.sandbox.game/en/experiences/Jamiroquai%20-%20Escape%20The%20Insanity/2607ac60-fd5c-42b0-ac01-d593b9b29490/page/',
    ],
  }),
  p('Dungeon Siege: Farmlands', 'The Sandbox', { flags: ['Branded IP'] }),
  // Official announcements of the experiences (The Sandbox blog; press release).
  p("Spinnin' Records — World's Biggest Demo Drop", 'The Sandbox', {
    flags: ['Branded IP'],
    links: ['https://sandboxgame.medium.com/the-worlds-biggest-demo-drop-dj-contest-is-coming-to-the-metaverse-31724010069e'],
  }),
  p('Deepak Chopra — Oasis of Quantum Consciousness', 'The Sandbox', {
    flags: ['Branded IP'],
    links: [
      'https://www.businesswire.com/news/home/20250415980265/en/Deepak-Chopra-MDs-New-Virtual-Meditation-Haven-Launches-in-The-Sandbox',
    ],
  }),
  // Official trailer on Metapeace's channel.
  p('Nobel Land by Metapeace', 'The Sandbox', {
    flags: ['Branded IP'],
    links: ['https://www.youtube.com/watch?v=aSkNru8u0Rs'],
  }),
  p('SurreaLisbon', 'The Sandbox'),
  p('The Shebeen', 'The Sandbox'),
  p('The Valley of Belonging II', 'The Sandbox'),
  p('Liberty Legends', 'The Sandbox'),
  p('Sports Land City Center', 'The Sandbox'),
  p('Sports Land Manager Legends', 'The Sandbox'),
  p('Sportsland Halloween', 'The Sandbox'),

  // Mobile
  p('Logic Pic', 'Mobile', {
    studio: 'Space Bit Games',
    links: [play('br.com.tapps.logicpic')],
    flags: ['LiveOps'],
    context: {
      en: 'Picture-logic puzzle game for iOS and Android, already live, with frequent new levels and updates.',
      pt: 'Quebra-cabeça de lógica com imagens para iOS e Android, já lançado e com novas fases e atualizações frequentes.',
    },
    contribution: {
      en: [
        'QA on a game already in LiveOps, with new levels and updates, some of them weekly',
        'Test scenarios written and run for each release, covering functionality, usability and stability',
        'Bugs documented and tracked in the backlog until the fix was verified',
      ],
      pt: [
        'QA em um jogo já em LiveOps, com novas fases e atualizações, algumas toda semana',
        'Cenários de teste de funcionalidade, usabilidade e estabilidade escritos e executados a cada entrega',
        'Bugs documentados e acompanhados no backlog até a validação da correção',
      ],
    },
    detail: {
      en: [
        'Testing of new levels as they were added to the game',
        'Validation of each update before it reached players',
        'Test scenarios created and run for the areas touched by the release',
        'Functional and regression testing of the existing features',
        'Usability and stability checks across the session',
        'Bugs documented and their progress followed in the backlog',
        'Fixes verified and retested',
        'Daily communication with the team about the issues found',
      ],
      pt: [
        'Testes das novas fases conforme entravam no jogo',
        'Validação de cada atualização antes de chegar aos jogadores',
        'Cenários de teste criados e executados para as áreas afetadas pela entrega',
        'Testes funcionais e de regressão no que já existia no jogo',
        'Testes de usabilidade e estabilidade durante a sessão',
        'Bugs documentados e acompanhados no backlog',
        'Correções validadas e retestadas',
        'Comunicação diária com a equipe sobre os problemas encontrados',
      ],
    },
  }),
  // The game's loop is 3v3, but the competitive feature tested here was asynchronous (challenge,
  // score and ranking), not live multiplayer matches — confirmed by Giovanni on 2026-09-16.
  p('Rumble Kong League', 'Mobile', {
    // The Google Play page is gone (404 since 2026-12), so only the App Store is linked.
    links: [appStore('6471519344')],
    testing: categoryScope.Mobile.filter((type) => type !== 'Multiplayer'),
    flags: ['Branded IP'],
    context: {
      en: '3v3 basketball game for iOS and Android, with an asynchronous competitive mode and a player ranking.',
      pt: 'Jogo de basquete 3v3 para iOS e Android, com modo competitivo assíncrono e ranking de jogadores.',
    },
    contribution: {
      en: [
        'QA from an early phase of the project through the release cycles on both stores',
        'Gameplay and feature testing, including the challenges, score and ranking of the competitive mode',
        'Compatibility and performance testing on low-end, mid-range and high-end devices',
      ],
      pt: [
        'QA desde o começo do projeto até os lançamentos nas duas lojas',
        'Testes de gameplay e features, incluindo desafios, pontuação e ranking do modo competitivo',
        'Testes de compatibilidade e performance em aparelhos de entrada, intermediários e topo de linha',
      ],
    },
    detail: {
      en: [
        'Functional and regression testing on each build, from an early phase of the project',
        'Challenges, score and ranking of the asynchronous competitive mode',
        'Exploratory testing across the game modes',
        'Compatibility on devices of different tiers, screen sizes and Android versions',
        'Performance during matches and in the menus',
        'UX reviewed along the player’s path in the app',
        'Build validation before each store submission',
        'App Store and Google Play release requirements',
        'Bugs documented with evidence and the fixes verified',
      ],
      pt: [
        'Testes funcionais e de regressão a cada build, desde o começo do projeto',
        'Desafios, pontuação e ranking do modo competitivo assíncrono',
        'Testes exploratórios nos modos de jogo',
        'Compatibilidade em aparelhos de diferentes níveis, tamanhos de tela e versões de Android',
        'Performance durante as partidas e nos menus',
        'Avaliação de UX no caminho do jogador pelo app',
        'Validação da build antes de cada envio às lojas',
        'Requisitos de lançamento da App Store e do Google Play',
        'Bugs documentados com evidências e correções validadas',
      ],
    },
    compliance: {
      en: 'App Store and Google Play release requirements',
      pt: 'Requisitos de lançamento na App Store e no Google Play',
    },
  }),
  p('Arcane Merge – Fantasy Mix', 'Mobile', {
    studio: 'Space Bit Games',
    platforms: ['Android'],
    links: [play('com.byaliens.spacebit.arcanemerge')],
  }),
  p('Sportia Football Cup', 'Mobile', {
    platforms: ['iOS', 'Android', 'Web'],
    ports: ['CrazyGames'],
    links: [
      play('com.hermitcrabstudio.f2p.footballstrikers'),
      appStore('6768308307', 'br/'),
      'https://www.crazygames.com/game/sportia-football-cup',
    ],
    status: { en: 'Rated 9.1/10 on CrazyGames', pt: 'Nota 9,1/10 no CrazyGames' },
  }),
  p('PSG Football Freestyle', 'Mobile', { flags: ['Branded IP'] }),
  p('All Stars Merge', 'Mobile', {
    links: [play('com.hermitcrabstudio.f2p.allstarsmerge'), appStore('6479314556')],
  }),
  p('FuntasticTeam Football Manager', 'Mobile', {
    links: [play('com.hermitcrabstudio.f2p.footballmanager'), appStore('6475968065')],
  }),
  p('Time Brasil .gameplay', 'Mobile', { links: [appStore('6479170787', 'br/')], flags: ['Branded IP'] }),
  // The app left Google Play in Dec 2025 (package com.hermitcrabstudio.f2p.mancityfreestyleacademy);
  // the trailer on the studio's own channel documents it.
  p('Manchester City Freestyle Academy', 'Mobile', {
    platforms: ['iOS', 'Android', 'Lume Pad 3D'],
    ports: ['Lume Pad'],
    testing: [...defaults.Mobile.testing, 'Stereo3D'],
    flags: ['Branded IP'],
    links: ['https://www.youtube.com/watch?v=IjUoiVVePZg'],
  }),
  p('Benfica Football Merge', 'Mobile', { flags: ['Branded IP'] }),
  p('Barcelona Football Freestyle', 'Mobile', { flags: ['Branded IP'] }),
  p('Arsenal Freestyle Show', 'Mobile', { flags: ['Branded IP'] }),

  // PC / Steam
  // Not the mobile game Sportia Football Cup (or its Gameloft port).
  p('Sportia', 'Steam', {
    links: ['https://store.steampowered.com/app/3897390/'],
    // The Steam page reads "Coming soon", with no date and no demo listed (checked 2026-09-16).
    status: { en: 'Coming soon on Steam', pt: 'Em breve na Steam' },
    context: {
      en: 'Arcade sports game for PC, with quick matches in several sports, athletes with special powers and leagues to climb.',
      pt: 'Jogo arcade de esportes para PC, com partidas rápidas em várias modalidades, atletas com poderes especiais e ligas para subir.',
    },
    contribution: {
      en: [
        'QA on the PC version, from new features to build validation',
        'Feature, gameplay, regression, exploratory, compatibility and performance testing',
        'Testing of stability in long sessions and of control response, with QA documentation',
      ],
      pt: [
        'QA da versão de PC, das novas features à validação das builds',
        'Testes de features, gameplay, regressão, exploratórios, compatibilidade e performance',
        'Testes de estabilidade em sessões longas e de resposta dos controles, com documentação de QA',
      ],
    },
    detail: {
      en: [
        'Testing of each sport, athlete and special power as it was added to the build',
        'Gameplay and match flow, including the hub, challenges and progression',
        'Regression on what already worked after every change',
        'Exploratory testing of unusual combinations of sport, athlete and special power',
        'Compatibility and performance testing on PC',
        "UX and FTUE assessed from a player's first match and first visit to the hub",
        'Progression and unlocks checked against the design',
        'Bugs identified, documented and tracked, and the fixes verified',
        'QA documentation kept up to date with the build',
        'Gameplay tested with keyboard and controller, and stability followed in long sessions',
      ],
      pt: [
        'Testes de cada modalidade, atleta e poder especial conforme entravam na build',
        'Gameplay e fluxo das partidas, incluindo o hub, os desafios e a progressão',
        'Regressão no que já funcionava depois de cada mudança',
        'Testes exploratórios com combinações incomuns de modalidade, atleta e poder especial',
        'Testes de compatibilidade e performance no PC',
        'Avaliação de UX e FTUE na primeira partida e na primeira visita ao hub',
        'Progressão e desbloqueios conferidos com base no design',
        'Bugs identificados, documentados e acompanhados, com as correções validadas',
        'Documentação de QA sempre atualizada com a build',
        'Jogabilidade testada com teclado e controle, e estabilidade acompanhada em sessões longas',
      ],
    },
    caseStudy: {
      challenge: {
        en: "Cover many combinations of sport, athlete and special power, along with gameplay, performance on different PCs and stability in long sessions.",
        pt: "Cobrir muitas combinações de modalidade, atleta e poder especial, além da jogabilidade, do desempenho em PCs diferentes e da estabilidade em sessões longas.",
      },
      result: {
        en: "Bugs documented and tracked, fixes verified in the build, and the game announced on Steam.",
        pt: "Bugs documentados e acompanhados, correções validadas na build e o jogo anunciado na Steam.",
      },
    },
  }),

  // Publishing & ports: Gameloft (telco stores)
  // Adapted and published through Gameloft on top of the QA history of the original mobile game.
  gameloft('Sportia Football Cup (Gameloft)', 'Hermit Crab Game Studio'),
  // A version of Rumble Kong League prepared for the telco channels through Gameloft.
  gameloft('RKL: Arcade Slam', 'Hermit Crab / Rumble League Studios'),
  bothPorts('Tetragon', 'Cafundó'),
  // Published by the studio as "Tetragon 2 - The Misalignment"; its gamescom page is gone (404).
  gameloft('Tetragon 2', 'Cafundó'),
  gameloft('Spin Football Rush', 'Cafundó'),
  bothPorts('Adventure Llama', 'Orube Game Studio'),
  gameloft('Super Mombo Quest', 'Orube Game Studio'),
  { ...gameloft('Hello Kitty – Activity Book for Kids', 'Webcore Games'), flags: ['Branded IP'] },

  // Publishing & ports: Leia Lume Pad 1 and 2 (3D tablets). Original studio only where confirmed.
  lumePad('Bump it Up'),
  lumePad('Double Bounce', 'Studica'),
  lumePad('Fire and Ice Run'),
  lumePad('Guitar & Drum: Music & Run'),
  lumePad('Guitar & Drum: Rainbow Band'),
  lumePad('Hang the Kings'),
  lumePad('Knight Swap'),
  lumePad('Knights Retreat'),
  lumePad('Kukulcan'),
  lumePad('Qubine'),
  lumePad('Tinker Racers'),
  lumePad('Tropical Kong Penalty', 'Maqna Interactive'),
  lumePad('Unlock the King'),

  // Applications: club editions of the eClub benefits platform and the prediction pools.
  p('Grêmio (eClub)', 'Applications', { flags: ['Branded IP'] }),
  // Announced by the club's press as "Gigante XP" inside the official Vasco app (Feb 2, 2026).
  p('Vasco (eClub)', 'Applications', {
    flags: ['Branded IP'],
    links: ['https://www.netvasco.com.br/n/378103/vasco-cria-jogo-gigante-xp-no-aplicativo-oficial'],
    status: { en: 'In the official Vasco app, as Gigante XP', pt: 'No app oficial do Vasco, como Gigante XP' },
  }),
  p('Bolão da UOL 2026', 'Applications', {
    flags: ['Branded IP'],
    links: ['https://www.uol.com.br/esporte/futebol/copa-do-mundo/jogos/bolao-do-uol.htm'],
  }),
  p('Bolão GRE-NAL 2026', 'Applications', {
    flags: ['Branded IP'],
    links: ['https://gauchazh.clicrbs.com.br/esportes/bolao/grenal-26'],
  }),
];

/** Games only (the Applications category is web products, not games). */
export const gameProjects = projects.filter((project) => project.category !== 'Applications');

/** Unique games in the catalog, shown as the exact number. */
export const gameCount = gameProjects.length;

/** Web applications in the catalog. */
export const appCount = projects.length - gameCount;

/** Ports to Gameloft (telco) and Lume Pad, rounded down to the ten ("20+"). */
export const portCount =
  Math.floor(projects.filter((x) => x.ports?.some((port) => port !== 'CrazyGames')).length / 10) * 10;

/** Plain link names: the visible label ("Steam") and the accessible one ("View on Steam"). */
export function linkLabel(url: string): { short: L; long: L } {
  const host = new URL(url).hostname;
  const same = (text: string): L => ({ en: text, pt: text });
  if (host.includes('steampowered')) return { short: same('Steam'), long: { en: 'View on Steam', pt: 'Ver na Steam' } };
  if (host.includes('play.google')) return { short: same('Google Play'), long: { en: 'View on Google Play', pt: 'Ver no Google Play' } };
  if (host.includes('apps.apple')) return { short: same('App Store'), long: { en: 'View on the App Store', pt: 'Ver na App Store' } };
  if (host.includes('crazygames')) return { short: same('CrazyGames'), long: { en: 'Play on CrazyGames', pt: 'Jogar no CrazyGames' } };
  if (host.includes('roblox')) return { short: same('Roblox'), long: { en: 'Play on Roblox', pt: 'Jogar no Roblox' } };
  if (host.includes('fortnite')) return { short: same('Fortnite'), long: { en: 'Play in Fortnite', pt: 'Jogar no Fortnite' } };
  if (host.includes('sandbox.game')) return { short: same('The Sandbox'), long: { en: 'Play in The Sandbox', pt: 'Jogar no The Sandbox' } };
  if (host.includes('youtube')) return { short: same('Trailer'), long: { en: 'Watch the trailer', pt: 'Ver o trailer' } };
  if (host.includes('fandom')) return { short: same('Wiki'), long: { en: 'Read about it on the wiki', pt: 'Ver na wiki' } };
  if (host.includes('hermitcrabstudio')) {
    return { short: { en: 'Studio page', pt: 'Página do estúdio' }, long: { en: 'Studio page', pt: 'Página do estúdio' } };
  }
  if (host.includes('joaofelipe')) {
    return { short: { en: 'Project page', pt: 'Página do projeto' }, long: { en: 'Project page', pt: 'Página do projeto' } };
  }
  if (/medium\.com|businesswire|getprosperouskids|netvasco/.test(host)) {
    return { short: { en: 'Announcement', pt: 'Anúncio' }, long: { en: 'Read the announcement', pt: 'Ver o anúncio' } };
  }
  // The prediction pools are the product itself: the link is where people play them.
  if (/uol\.com\.br|gauchazh/.test(host)) {
    return { short: { en: 'Official page', pt: 'Página oficial' }, long: { en: 'Open the official page', pt: 'Abrir a página oficial' } };
  }
  return { short: { en: 'Link', pt: 'Link' }, long: { en: 'Open link', pt: 'Abrir link' } };
}

/** The public page linked from a featured card: an explicit one, or the main store link. */
export const pageOf = (project: Project): string | undefined => project.page ?? project.links?.[0];

/**
 * Six titles of equal weight, chosen for the range of platforms and situations they cover: a PC game
 * in development, a live Fortnite island, a Roblox game followed from development into LiveOps, a
 * mobile product already in LiveOps, a mobile release cycle and a licensed IP experience.
 */
const featuredOrder = [
  'Sportia',
  'Football Tycoon (Soccer Tycoon)',
  'Pro Kick Simulator',
  'Logic Pic',
  'Rumble Kong League',
  'The Walking Dead: Through the Tower',
];

export const isFeatured = (project: Project) => featuredOrder.includes(projectKey(project));

// A featured card must say what Giovanni did and link a public page; the build fails otherwise.
export const featuredProjects = featuredOrder.map((key) => {
  const project = projects.find((x) => projectKey(x) === key);
  if (!project) throw new Error(`Featured project not found: ${key}`);
  if (!coverOf(project)) throw new Error(`Featured project without a cover: ${key}`);
  if (!project.context || !project.contribution) throw new Error(`Featured project without context or contribution: ${key}`);
  if (!project.detail) throw new Error(`Featured project without a detailed scope: ${key}`);
  if (!pageOf(project)) throw new Error(`Featured project without a public page: ${key}`);
  return project;
});

export const coverUrl = (slug: string, width: number) => `${import.meta.env.BASE_URL}covers/${slug}-${width}.webp`;

/** Every generated width, with its real pixel width as the descriptor. */
export const coverSrcSet = (slug: string, art: CoverArt) => art.widths.map((w) => `${coverUrl(slug, w)} ${w}w`).join(', ');

/**
 * Brands and IPs present in the products above, kept apart from the platforms and channels those
 * games were published through.
 */
export const brandGroups: { title: L; items: string[] }[] = [
  {
    title: {
      en: 'Brands and IPs in the products I tested',
      pt: 'Marcas e IPs dos produtos que testei',
    },
    items: [
      'The Walking Dead',
      'Manchester City',
      'FC Barcelona',
      'PSG',
      'Dungeon Siege',
      'Arsenal',
      'CAIXA',
      'Vasco da Gama',
      'Benfica',
      'Maradona',
      'Atlético Mineiro',
      'Grêmio',
      'Time Brasil (COB)',
      "Spinnin' Records",
      'Warner Music Group',
      'Jamiroquai',
      'Deepak Chopra',
      'Metapeace',
      'Hello Kitty',
      'UOL',
    ],
  },
  {
    title: {
      en: 'Platforms and stores',
      pt: 'Plataformas e lojas',
    },
    items: [
      'Roblox',
      'Fortnite/UEFN',
      'The Sandbox',
      'PC/Steam',
      'iOS / App Store',
      'Android / Google Play',
      'CrazyGames',
      'Gameloft (telco)',
      'Leia Lume Pad',
    ],
  },
];

/**
 * The logos on the home page, each with the title the brand appears in. Official files in public/brands/, never
 * redrawn. `shape`: a round or shield badge, or a wide name.
 */
export const brandLogos: { name: string; file: string; shape: 'badge' | 'wide'; project: Project }[] = (
  [
    ['The Walking Dead', 'walking-dead.svg', 'wide', 'The Walking Dead: Through the Tower'],
    ['Manchester City', 'manchester-city.svg', 'badge', 'Manchester City Freestyle Academy'],
    ['FC Barcelona', 'barcelona.svg', 'badge', 'Barcelona Football Freestyle'],
    ['PSG', 'psg.svg', 'badge', 'PSG Football Freestyle'],
    ['Warner Music Group', 'warner.svg', 'wide', "Spinnin' Records — World's Biggest Demo Drop"],
    ['Arsenal', 'arsenal.svg', 'badge', 'Arsenal Freestyle Show'],
    ['Benfica', 'benfica.svg', 'badge', 'Benfica Football Merge'],
    ['CAIXA', 'caixa.svg', 'wide', 'CAIXA Universe'],
    ['Jamiroquai', 'jamiroquai.svg', 'wide', 'Jamiroquai — Escape the Insanity'],
    ['Vasco da Gama', 'vasco.svg', 'badge', 'Vasco Universe'],
    ['Atlético Mineiro', 'atletico.svg', 'badge', 'Corrida do Galo'],
    ['Grêmio', 'gremio.svg', 'badge', 'Grêmio Universe'],
    ["Spinnin' Records", 'spinnin.svg', 'badge', "Spinnin' Records — World's Biggest Demo Drop"],
    ['Time Brasil (COB)', 'time-brasil.svg', 'badge', 'Time Brasil .gameplay'],
    ['Deepak Chopra', 'chopra.webp', 'wide', 'Deepak Chopra — Oasis of Quantum Consciousness'],
    ['UOL', 'uol.svg', 'wide', 'Bolão da UOL 2026'],
  ] as [name: string, file: string, shape: 'badge' | 'wide', key: string][]
).map(([name, file, shape, key]) => {
  const project = projects.find((item) => projectKey(item) === key);
  if (!project) throw new Error(`Brand without a title: ${name}`);
  if (!brandGroups[0].items.includes(name)) throw new Error(`Logo of a brand that is not listed: ${name}`);
  return { name, file, shape, project };
});

/** Brands with no official logo file to use: named in one line below the logos. */
export const otherBrands = brandGroups[0].items.filter((name) => !brandLogos.some((brand) => brand.name === name));

export const brands = brandGroups.flatMap((group) => group.items);
