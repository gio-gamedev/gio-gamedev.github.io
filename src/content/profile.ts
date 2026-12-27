import { asset, identity, same } from './identity';
import { brandGroups, gameCount, portCount } from './projects';
import { qaYears, techYears } from './stats';
import type { L } from './types';

export { contactFacts, languageLine, languageList, languages } from './identity';

export const profile = {
  ...identity,
  /** Where the experience is, right under the name. Plain facts, no slogan. */
  hook: {
    en: 'I test games on Roblox, Fortnite (UEFN), The Sandbox, mobile and PC',
    pt: 'Testo jogos em Roblox, Fortnite (UEFN), The Sandbox, mobile e PC',
  } as L,
  /** What he does, in the words QA job posts use. The numbers live in the line below. */
  headline: {
    en: 'I plan and run functional, exploratory, regression, multiplayer and compatibility tests. I report bugs with steps and evidence, investigate issues with logs and APIs, and validate builds before release.',
    pt: 'Planejo e executo testes funcionais, exploratórios, de regressão, multiplayer e de compatibilidade. Reporto bugs com passos e evidências, investigo falhas com logs e APIs e valido builds antes do lançamento.',
  } as L,
  avatar: asset('avatar.webp'),
  /** The same photo at the sizes it is actually shown. */
  avatarSrcSet: [`${asset('avatar-240.webp')} 240w`, `${asset('avatar-320.webp')} 320w`, `${asset('avatar.webp')} 480w`].join(', '),
};

/** EF SET English Certificate: the overall result, with the public page that shows the full certificate. */
export const efset = {
  name: same('EF SET English Certificate'),
  issuer: 'EF SET',
  date: { en: 'Sep 15, 2026', pt: '15/09/2026' } as L,
  iso: '2026-09-15',
  year: '2026',
  level: 'B1 Intermediate',
  verify: 'https://cert.efset.org/zCsGzw',
};

/** Game platforms covered: the hero facts count them. */
export const platformList: L<string[]> = {
  en: ['Roblox', 'Fortnite (UEFN)', 'The Sandbox', 'iOS and Android', 'PC/Steam', 'Lume Pad 3D'],
  pt: ['Roblox', 'Fortnite (UEFN)', 'The Sandbox', 'iOS e Android', 'PC/Steam', 'Lume Pad 3D'],
};

/** The one place with headline numbers: the line under the hero. */
export const heroFacts: { value: string; label: L; href?: string }[] = [
  { value: `${qaYears}+`, label: { en: 'years in Game QA', pt: 'anos em QA de jogos' } },
  { value: String(gameCount), label: { en: 'games tested', pt: 'jogos testados' } },
  { value: String(platformList.en.length), label: { en: 'platforms', pt: 'plataformas' } },
  // The award keeps its own name in both languages, as it does in the recognition section.
  { value: '2024', label: { en: 'Best Team QA award, Testathon', pt: 'Prêmio Best Team QA, Testathon' }, href: '#recognition' },
];

/** Summary for the resume and the machine-readable files. Supports **bold** markers. */
export const summary = {
  lead: {
    en: `Game QA Analyst with **${qaYears} years** in game studios and **${techYears} years** in technology. I have tested **${gameCount} games** and interactive experiences on Roblox, Fortnite/UEFN, The Sandbox, mobile, PC and Lume Pad 3D.`,
    pt: `Analista de QA de jogos com **${qaYears} anos** em estúdios de jogos e **${techYears} anos** em tecnologia. Já testei **${gameCount} jogos** e experiências interativas em Roblox, Fortnite/UEFN, The Sandbox, mobile, PC e Lume Pad 3D.`,
  } as L,
  technical: {
    en: 'Test planning and execution across gameplay, functional, regression, smoke, exploratory, multiplayer, UX/FTUE, compatibility, performance, accessibility and localization testing, with risk-based coverage and release validation supporting go/no-go decisions with the production team. I also have a background in web and backend development, which helps with API testing, SQL and log-based investigation.',
    pt: 'Planejamento e execução de testes de gameplay, funcionais, de regressão, smoke, exploratórios, multiplayer, UX/FTUE, compatibilidade, performance, acessibilidade e localização, com cobertura baseada em risco e validação de release apoiando decisões de go/no-go com a equipe de produção. Também tenho base em desenvolvimento web e backend, o que ajuda em testes de API, SQL e investigação com logs.',
  } as L,
};

export type Job = {
  /** ISO month, e.g. "2022-11"; rendered in <time datetime>. */
  start: string;
  /** Omit for the current role. */
  end?: string;
  role: L;
  company: string;
  /** The few short lines on the card; the bullets open in a dialog. */
  highlights?: L<string[]>;
  /** Each bullet opens with what it is about, in **bold**, so the list can be scanned. */
  bullets: L<string[]>;
  /** One short line under the bullets, such as the titles tested. */
  note?: L;
  platforms?: string;
  tools?: string;
};

export const experience: { title: L; compact?: boolean; highlights?: L<string[]>; jobs: Job[] }[] = [
  {
    title: { en: 'Game QA', pt: 'Game QA' },
    jobs: [
      {
        start: '2022-11',
        role: { en: 'QA Analyst', pt: 'Analista de QA' },
        company: 'Hermit Crab Game Studio',
        highlights: {
          en: [
            'Game testing on Roblox, Fortnite (UEFN), The Sandbox, mobile and PC',
            'Test cases, bug reports and regression testing',
            'Bug investigation with logs, APIs and analytics',
            'Build and release validation with the production team',
          ],
          pt: [
            'Testes de jogos em Roblox, Fortnite (UEFN), The Sandbox, mobile e PC',
            'Casos de teste, bug reports e testes de regressão',
            'Investigação de bugs com logs, APIs e analytics',
            'Validação de builds e releases com a equipe de produção',
          ],
        },
        bullets: {
          en: [
            '**Gameplay, functional, exploratory, regression, smoke and multiplayer testing** on Roblox, Fortnite (UEFN), The Sandbox, mobile, PC and Lume Pad 3D, also covering UX/FTUE, accessibility and localization',
            '**Test cases, checklists and exploratory scenarios** written from the requirements and risks of each project, with scope and priorities',
            '**Bugs reproduced and documented** with steps, severity and evidence, then tracked, retested after the fix and covered by regression',
            '**Technical investigation** with adb/logcat and Firebase Crashlytics, API tests in Postman and analytics events checked in GameAnalytics, Firebase and Roblox Analytics',
            '**Build and release validation** with the production team, supporting the go/no-go decision and checking the requirements of Roblox, Fortnite, The Sandbox, the App Store and Google Play',
            '**Compatibility and performance** on low-end to high-end devices, with different screen sizes, resolutions and controllers',
            `**${portCount}+ ports of partner-studio games** to carrier (telco) stores through Gameloft and to Lume Pad 3D tablets, plus web releases on CrazyGames`,
            '**AI in daily QA work** for test cases, documentation and analysis, plus improvements to an internal QA tool',
          ],
          pt: [
            '**Testes de gameplay, funcionais, exploratórios, de regressão, smoke e multiplayer** em Roblox, Fortnite (UEFN), The Sandbox, mobile, PC e Lume Pad 3D, cobrindo também UX/FTUE, acessibilidade e localização',
            '**Casos de teste, checklists e cenários exploratórios** escritos a partir dos requisitos e dos riscos de cada projeto, com escopo e prioridades',
            '**Bugs reproduzidos e documentados** com passos, severidade e evidências, depois acompanhados, retestados após a correção e cobertos por regressão',
            '**Investigação técnica** com adb/logcat e Firebase Crashlytics, testes de API no Postman e eventos de analytics conferidos no GameAnalytics, no Firebase e no Roblox Analytics',
            '**Validação de builds e releases** com a equipe de produção, apoiando a decisão de go/no-go e conferindo os requisitos de Roblox, Fortnite, The Sandbox, App Store e Google Play',
            '**Compatibilidade e performance** em aparelhos de entrada a topo de linha, com diferentes telas, resoluções e controles',
            `**Mais de ${portCount} portes de jogos de estúdios parceiros** para lojas de operadoras (telco) pela Gameloft e para os tablets 3D Lume Pad, além de lançamentos web no CrazyGames`,
            '**IA no dia a dia de QA** em casos de teste, documentação e análise, além de melhorias em uma ferramenta interna de QA',
          ],
        },
        platforms: 'Roblox · Fortnite/UEFN · The Sandbox (Web3) · Mobile · PC · Lume Pad 3D',
        tools:
          'Jira · ClickUp · adb/logcat · Android Studio · TestFlight · Google Play Console · Firebase Crashlytics · Postman · Git · UEFN · Roblox Studio · Unity',
      },
      {
        start: '2022-09',
        end: '2022-11',
        role: { en: 'QA Analyst', pt: 'Analista de QA' },
        company: 'Space Bit Games',
        highlights: {
          en: [
            'Testing of Logic Pic, a mobile game with over 5 million downloads',
            'Testing of Arcane Merge – Fantasy Mix for Android',
            'Test scenarios, bug reports and fix verification',
          ],
          pt: [
            'Testes de Logic Pic, jogo mobile com mais de 5 milhões de downloads',
            'Testes de Arcane Merge – Fantasy Mix para Android',
            'Cenários de teste, bug reports e validação de correções',
          ],
        },
        bullets: {
          en: [
            '**Logic Pic**, a game already in LiveOps, with new levels and updates tested in frequent release cycles',
            'Test scenarios for functionality, usability and stability, with bugs tracked in the backlog and retested after the fix',
            '**Arcane Merge – Fantasy Mix**, running tests, documenting bugs and verifying fixes',
          ],
          pt: [
            '**Logic Pic**, jogo já em LiveOps, com novas fases e atualizações testadas em ciclos frequentes de entrega',
            'Cenários de teste de funcionalidade, usabilidade e estabilidade, com bugs acompanhados no backlog e retestados após a correção',
            '**Arcane Merge – Fantasy Mix**, com execução de testes, documentação de bugs e validação de correções',
          ],
        },
        platforms: 'Mobile (iOS · Android)',
      },
    ],
  },
  {
    title: { en: 'Development and IT', pt: 'Desenvolvimento e TI' },
    compact: true,
    highlights: {
      en: [
        'Web and backend development with PHP, JavaScript and React',
        'API testing and data validation with SQL',
        'Technical support for computers, software and networks',
      ],
      pt: [
        'Desenvolvimento web e backend com PHP, JavaScript e React',
        'Testes de API e validação de dados com SQL',
        'Suporte técnico a computadores, softwares e redes',
      ],
    },
    jobs: [
      {
        start: '2020-08',
        end: '2021-06',
        role: { en: 'Backend Developer (PHP)', pt: 'Desenvolvedor Backend (PHP)' },
        // One company under two names; Giovanni worked there twice.
        company: 'Cooper Card / Cooper Tec',
        bullets: {
          en: [
            'Developed and maintained PHP backend systems and web services, working with APIs, databases and application integration',
            'Tested APIs, web applications and systems, including SQL queries and data validation',
          ],
          pt: [
            'Desenvolvimento e manutenção de sistemas backend em PHP e web services, com APIs, bancos de dados e integração de aplicações',
            'Testes de APIs, aplicações web e sistemas, incluindo consultas SQL e validação de dados',
          ],
        },
        tools: 'PHP · SQL · REST · JSON',
      },
      {
        start: '2019-09',
        end: '2020-08',
        role: { en: 'Web Developer (PHP)', pt: 'Desenvolvedor Web (PHP)' },
        company: 'Mark Up',
        bullets: {
          en: ['Developed and maintained web applications with PHP/CakePHP, JavaScript and React'],
          pt: ['Desenvolvimento e manutenção de aplicações web com PHP/CakePHP, JavaScript e React'],
        },
        tools: 'PHP · CakePHP · JavaScript · React',
      },
      {
        start: '2019-05',
        end: '2019-09',
        role: { en: 'Web Systems Developer (PHP)', pt: 'Desenvolvedor de Sistemas Web (PHP)' },
        company: 'Cooper Card / Cooper Tec',
        bullets: {
          en: ['Developed PHP backend web services, and tested APIs and applications with SQL data validation'],
          pt: ['Desenvolvimento de web services backend em PHP, e testes de APIs e aplicações com validação de dados em SQL'],
        },
        tools: 'PHP · SQL · REST',
      },
      {
        start: '2014-02',
        end: '2015-03',
        role: { en: 'IT Assistant', pt: 'Assistente de TI' },
        company: 'Sercomputer',
        bullets: {
          en: ['Provided technical support and maintenance for computers, peripherals, software and network devices'],
          pt: ['Suporte técnico e manutenção de computadores, periféricos, softwares e dispositivos de rede'],
        },
      },
    ],
  },
];

/**
 * Market-standard skill names (what job posts and screening tools search for), in eight rows that
 * can be scanned one at a time. Everything here is backed by the experience and the catalog; there
 * are no levels, no ratings and nothing repeated to pad the list.
 */
export type SkillGroup = { title: L; items: L<string[]> };

/** Same wording in both languages (tool and platform names are not translated). */
const list = (text: string): L<string[]> => ({ en: text.split(' · '), pt: text.split(' · ') });

export const skills: SkillGroup[] = [
  {
    title: { en: 'Types of testing', pt: 'Tipos de teste' },
    items: {
      en: ['Manual testing', 'gameplay', 'functional', 'regression', 'exploratory', 'smoke', 'multiplayer', 'progression and economy', 'compatibility', 'performance', 'stability', 'UX/FTUE', 'accessibility', 'localization'],
      pt: ['Teste manual', 'gameplay', 'funcional', 'regressão', 'exploratório', 'smoke', 'multiplayer', 'progressão e economia', 'compatibilidade', 'performance', 'estabilidade', 'UX/FTUE', 'acessibilidade', 'localização'],
    },
  },
  {
    title: { en: 'Planning and release', pt: 'Planejamento e release' },
    items: {
      en: ['GDD and requirements analysis', 'test planning', 'test cases', 'checklists', 'risk-based testing', 'bug reporting', 'retesting', 'QA documentation', 'build and release validation', 'platform and store compliance', 'LiveOps', 'go/no-go support', 'Scrum'],
      pt: ['Análise de GDD e requisitos', 'plano de testes', 'casos de teste', 'checklists', 'testes baseados em risco', 'bug report', 'reteste', 'documentação de QA', 'validação de build e release', 'compliance de plataforma e loja', 'LiveOps', 'apoio ao go/no-go', 'Scrum'],
    },
  },
  // The same list the catalog and llms.txt use.
  { title: brandGroups[1].title, items: { en: brandGroups[1].items, pt: brandGroups[1].items } },
  {
    title: { en: 'Technical QA', pt: 'QA técnico' },
    items: {
      en: ['Bug investigation', 'log analysis', 'adb/logcat', 'Firebase Crashlytics', 'Chrome DevTools', 'API testing (REST)', 'Postman', 'SQL', 'analytics event validation', 'GameAnalytics', 'Firebase', 'Roblox Analytics'],
      pt: ['Investigação de bugs', 'análise de logs', 'adb/logcat', 'Firebase Crashlytics', 'Chrome DevTools', 'testes de API (REST)', 'Postman', 'SQL', 'validação de eventos de analytics', 'GameAnalytics', 'Firebase', 'Roblox Analytics'],
    },
  },
  {
    title: { en: 'Tools', pt: 'Ferramentas' },
    items: list('Jira · ClickUp · HacknPlan · Notion · Miro · Android Studio · TestFlight · Google Play Console · Git'),
  },
  {
    title: { en: 'Engines', pt: 'Engines' },
    items: {
      en: ['Unreal Editor for Fortnite (UEFN)', 'Roblox Studio', 'Unity', 'Construct', 'GameMaker'],
      pt: ['Unreal Editor for Fortnite (UEFN)', 'Roblox Studio', 'Unity', 'Construct', 'GameMaker'],
    },
  },
  {
    title: { en: 'AI in QA', pt: 'IA no QA' },
    items: {
      en: ['Claude', 'ChatGPT', 'Gemini', 'test plans and test cases', 'log analysis', 'automated tests', 'localization review', 'documentation'],
      pt: ['Claude', 'ChatGPT', 'Gemini', 'planos e casos de teste', 'análise de logs', 'testes automatizados', 'revisão de localização', 'documentação'],
    },
  },
  {
    title: { en: 'Development', pt: 'Desenvolvimento' },
    items: list('PHP · CakePHP · JavaScript · React · SQL · REST APIs · JSON'),
  },
];

export type Photo = { file: string; width: number; height: number; widths: number[]; alt: L; caption: L };

/** A team award: the text says so and every member is credited. */
export const recognition = {
  event: 'Testathon World Tour São Paulo',
  year: '2024',
  /** Full wording, for the resume and the machine-readable files. */
  result: { en: 'Winner — Best Team QA', pt: 'Vencedor — Best Team QA' } as L,
  /** The eyebrow above the heading names the award only: "winner" and the event follow right below. */
  badge: same('Best Team QA') as L,
  note: {
    en: 'Winner of the Best Team QA award, as a team, at Testathon World Tour São Paulo 2024.',
    pt: 'Vencedor do prêmio Best Team QA, em equipe, no Testathon World Tour São Paulo 2024.',
  } as L,
  /** The line on the page, where the event is already the heading. */
  short: {
    en: 'Winner of the Best Team QA award, as a team.',
    pt: 'Vencedor do prêmio Best Team QA, em equipe.',
  } as L,
  // Full names for the resume and the machine-readable files; the page itself shows first names
  // only, without a link out, so a recruiter reading it has no reason to leave the page.
  team: [
    { name: 'Karen Farah' },
    { name: 'Samara Cardoso' },
    { name: 'Giovanni Mariano' },
    { name: 'Vinicius Mafra Lopes' },
    { name: 'Amanda Oliveira' },
    { name: 'Jenifer Silva' },
  ],
  video: 'https://www.youtube.com/watch?v=7RrugYqfK1k',
  /** Event photos (public/testathon/<file>-<width>.webp). Nobody is named in the photos. */
  photos: [
    {
      file: 'premiacao',
      width: 2048,
      height: 1365,
      widths: [640, 1280, 2048],
      alt: {
        en: 'Award moment at Testathon World Tour São Paulo 2024: people holding "Winner — Best Team" certificates',
        pt: 'Premiação no Testathon World Tour São Paulo 2024: pessoas segurando certificados "Winner — Best Team"',
      },
      caption: {
        en: 'Best Team QA award, Testathon World Tour São Paulo 2024',
        pt: 'Entrega do prêmio Best Team QA, Testathon World Tour São Paulo 2024',
      },
    },
    {
      file: 'equipe',
      width: 2048,
      height: 1365,
      widths: [640, 1280, 2048],
      alt: {
        en: 'Group photo in front of the Testathon screen, São Paulo 2024',
        pt: 'Foto em grupo em frente ao painel do Testathon, São Paulo 2024',
      },
      caption: { en: 'In front of the Testathon screen', pt: 'Em frente ao painel do Testathon' },
    },
    {
      file: 'participantes',
      width: 2048,
      height: 1365,
      widths: [640, 1280, 2048],
      alt: {
        en: 'Group photo of the participants of Testathon World Tour São Paulo 2024',
        pt: 'Foto coletiva dos participantes do Testathon World Tour São Paulo 2024',
      },
      caption: { en: 'Event participants', pt: 'Participantes do evento' },
    },
  ] as Photo[],
};

/**
 * LinkedIn recommendation, quoted exactly as written, in Portuguese on both versions of the site.
 * The English page adds `translation` below it, marked as a reference: the quote above stays the
 * recommendation as Karen wrote it.
 */
export const testimonial = {
  quote:
    'Trabalho com o Giovanni há anos e posso atestar sobre sua paixão por jogos e qualidade. É uma grande facilidade trabalhar com ele, visto que é solícito, proativo e muito dedicado com o que faz. Me ajudou muito a crescer e trabalhar melhor em equipe, admiro sua organização, responsabilidade e tato com os times.',
  translation:
    'I have worked with Giovanni for years and I can vouch for his passion for games and for quality. He is very easy to work with: helpful, proactive and deeply dedicated to what he does. He helped me a lot to grow and to work better in a team; I admire his organization, his sense of responsibility and the tact he has with teams.',
  /** One sentence for the page: word for word in Portuguese, from the translation in English. */
  excerpt: {
    en: 'He is very easy to work with: helpful, proactive and deeply dedicated to what he does.',
    pt: 'É uma grande facilidade trabalhar com ele, visto que é solícito, proativo e muito dedicado com o que faz.',
  } as L,
  author: 'Karen Farah',
  role: { en: 'QA Lead, Hermit Crab Game Studio', pt: 'QA Lead, Hermit Crab Game Studio' } as L,
  context: {
    en: 'LinkedIn recommendation, Sep 2, 2026 · supervised Giovanni directly',
    pt: 'Recomendação no LinkedIn, 02/09/2026 · supervisionou Giovanni diretamente',
  } as L,
};

/** A scanned document shown in the dialog (public/certificados/<image>.webp, plus a -480 thumbnail). */
export type Scan = { image: string; size: { width: number; height: number } };

export type Education = {
  institution: string;
  degree: L;
  /** Course dates, ISO months: the main information. */
  start: string;
  end: string;
  /** Degree conferral and diploma issue, ISO days: shown only with the diploma. */
  conferral?: string;
  diploma?: string;
  note?: L;
  /** Diploma scan, with the birth date covered. */
  scan?: Scan;
};

export const education: Education[] = [
  {
    institution: 'FATEC Ourinhos (Faculdade de Tecnologia de Ourinhos)',
    degree: { en: 'Technology Degree in Digital Games', pt: 'Tecnólogo em Jogos Digitais' },
    start: '2016-02',
    end: '2018-12',
    conferral: '2019-02-22',
    diploma: '2019-03-14',
    scan: { image: 'fatec-jogos-digitais', size: { width: 1400, height: 990 } },
  },
  {
    institution: 'SENAI Santo Antônio da Platina (PR)',
    degree: { en: 'IT Technician', pt: 'Técnico em Informática' },
    start: '2012-07',
    end: '2013-12',
    diploma: '2014-09-12',
    note: { en: '1,080 hours · PRONATEC program', pt: '1.080 horas · programa PRONATEC' },
    scan: { image: 'senai-tecnico-informatica', size: { width: 1400, height: 1016 } },
  },
];

export type Certificate = Scan & {
  name: L;
  issuer: string;
  date: L;
  /** Year, for the resume and structured data. */
  year: string;
  thumb: { width: number; height: number };
};

/** Selected certificates with an image (the EF SET certificate is shown as text, see efset). */
export const certificates: Certificate[] = [
  {
    name: same('Scrum Foundation Professional Certificate (SFPC)'),
    issuer: 'CertiProf',
    date: { en: 'Jun 17, 2020', pt: '17/06/2020' },
    year: '2020',
    image: 'certiprof-scrum-foundation',
    size: { width: 920, height: 650 },
    thumb: { width: 480, height: 339 },
  },
  {
    name: { en: 'Usability Evaluation (40 h)', pt: 'Avaliação de Usabilidade (40 h)' },
    issuer: 'Lúmina, UFRGS',
    date: { en: 'Feb–Jun 2018', pt: 'fev–jun/2018' },
    year: '2018',
    image: 'lumina-avaliacao-usabilidade',
    size: { width: 814, height: 575 },
    thumb: { width: 480, height: 339 },
  },
];

/** Everything else, text only, with institution and date. */
export const otherCertificates: L[] = [
  {
    en: 'Pentest: Penetration Testing, short course, FATEC Ourinhos, Oct 2016',
    pt: 'Pentest: Teste de Invasão, minicurso, FATEC Ourinhos, out/2016',
  },
  {
    en: 'Augmented Reality with Unity, short course, FATEC Ourinhos, Oct 2018',
    pt: 'Realidade Aumentada com Unity, minicurso, FATEC Ourinhos, out/2018',
  },
  {
    en: 'Game Programming and Creation; Hardware, 82.5-hour courses, CENAIC, 2011–2012',
    pt: 'Programação e Criação de Games; Hardware, cursos de 82,5 h, CENAIC, 2011–2012',
  },
  {
    en: 'French 1, 160 hours, CELEM, Paraná State Department of Education, 2019',
    pt: 'Francês 1, 160 horas, CELEM, Secretaria de Estado da Educação do Paraná, 2019',
  },
  {
    en: 'Honorable mention, Brazilian Mathematics Olympiad for Public Schools (OBMEP), 2008 and 2010',
    pt: 'Menção honrosa, Olimpíada Brasileira de Matemática das Escolas Públicas (OBMEP), 2008 e 2010',
  },
];

