import { identity } from './identity';
import type { L } from './types';

const NAME = identity.name;

/** Interface labels. Long-form content lives in profile.ts and projects.ts. */
export const ui = {
  a11y: {
    skip: { en: 'Skip to content', pt: 'Pular para o conteúdo' },
    mainNav: { en: 'Main navigation', pt: 'Navegação principal' },
    language: { en: 'Language', pt: 'Idioma' },
    menu: { en: 'Menu', pt: 'Menu' },
    theme: { en: 'Toggle light or dark theme', pt: 'Alternar tema claro ou escuro' },
    newTab: { en: '(opens in a new tab)', pt: '(abre em nova aba)' },
  },
  nav: {
    home: { en: 'Home', pt: 'Início' },
    practice: { en: 'QA process', pt: 'Processo de QA' },
    projects: { en: 'Projects', pt: 'Projetos' },
    contact: { en: 'Contact', pt: 'Contato' },
  },
  header: {
    resume: { en: 'Resume', pt: 'Currículo' },
    resumeLabel: { en: 'Download resume (PDF)', pt: 'Baixar currículo (PDF)' },
  },
  hero: {
    projects: { en: 'View projects', pt: 'Ver projetos' },
    resume: { en: 'Download resume', pt: 'Baixar currículo' },
    resumeLabel: { en: 'Download resume (PDF, English)', pt: 'Baixar currículo (PDF, português)' },
    photo: { en: `Photo of ${NAME}`, pt: `Foto de ${NAME}` },
    facts: { en: 'At a glance', pt: 'Em resumo' },
  },
  resume: {
    pdf: { en: 'Resume (PDF)', pt: 'Currículo (PDF)' },
    view: { en: 'View', pt: 'Ver' },
    viewLabel: { en: 'View resume (PDF, opens in a new tab)', pt: 'Ver currículo (PDF, abre em nova aba)' },
  },
  sections: {
    projects: { en: 'Selected QA projects', pt: 'Projetos de QA em destaque' },
    // The counts live in the catalog block below the cards, so they are not repeated here.
    projectsSubtitle: {
      en: 'Six games from different platforms, tested at different stages of development.',
      pt: 'Seis jogos de plataformas diferentes, testados em diferentes fases do desenvolvimento.',
    },
    experience: { en: 'Work experience', pt: 'Experiência profissional' },
    skills: { en: 'Skills', pt: 'Competências' },
    recognition: { en: 'Recognition', pt: 'Reconhecimento' },
    gaming: { en: 'Gaming background', pt: 'Repertório de jogos' },
    education: { en: 'Education and certificates', pt: 'Formação e certificados' },
  },
  projects: {
    contribution: { en: 'My contribution', pt: 'Minha contribuição' },
    compliance: { en: 'Compliance', pt: 'Compliance' },
    details: { en: 'View details', pt: 'Ver detalhes' },
    scopeFull: { en: 'Full list of tests', pt: 'Lista completa de testes' },
    product: { en: 'The product', pt: 'O produto' },
    // Mini case-study projects only (see caseStudy in projects.ts): Product/Challenge/Contribution/
    // Result, in that order.
    challenge: { en: 'Challenge', pt: 'Desafio' },
    result: { en: 'Result', pt: 'Resultado' },
    brands: { en: 'Brands I have worked with', pt: 'Marcas com que trabalhei' },
    brandsSubtitle: {
      en: 'Clubs, companies and IPs in the games and apps I tested.',
      pt: 'Clubes, empresas e IPs dos jogos e aplicativos que testei.',
    },
    otherBrands: { en: 'Also:', pt: 'Também:' },
    catalogTitle: { en: 'All projects', pt: 'Todos os projetos' },
    // One line that spells out how the two counts add up ("97 titles: 90 games + 7 web apps").
    catalogSummary: {
      en: (games: number, apps: number) => `${games + apps} titles: ${games} games and ${apps} web apps`,
      pt: (games: number, apps: number) => `${games + apps} títulos: ${games} jogos e ${apps} aplicações web`,
    },
    seeAll: { en: 'See all projects', pt: 'Ver todos os projetos' },
    byOrigin: {
      en: (studio: string) => `by ${studio}`,
      pt: (studio: string) => `de ${studio}`,
    },
    formerly: {
      en: (name: string) => `formerly ${name}`,
      pt: (name: string) => `antes ${name}`,
    },
  },
  gallery: {
    // The line under the heading shows how the total splits, so the counts never look like a contradiction.
    title: { en: 'QA projects', pt: 'Projetos de QA' },
    intro: {
      en: (games: number, apps: number) => `${games + apps} titles tested (${games} games and ${apps} web apps) on mobile, PC, Roblox, Fortnite and The Sandbox.`,
      pt: (games: number, apps: number) => `${games + apps} títulos testados (${games} jogos e ${apps} aplicações web) em mobile, PC, Roblox, Fortnite e The Sandbox.`,
    },
    filters: { en: 'Filter by platform', pt: 'Filtrar por plataforma' },
    all: { en: 'All', pt: 'Todos' },
    tests: { en: 'Tests:', pt: 'Testes:' },
    games: {
      en: (n: number) => `${n} ${n === 1 ? 'game' : 'games'}`,
      pt: (n: number) => `${n} ${n === 1 ? 'jogo' : 'jogos'}`,
    },
    apps: {
      en: (n: number) => `${n} web apps`,
      pt: (n: number) => `${n} aplicações web`,
    },
    showAll: {
      en: (n: number) => `See all ${n} games`,
      pt: (n: number) => `Ver os ${n} jogos`,
    },
    showLess: { en: 'Show fewer', pt: 'Mostrar menos' },
  },
  practice: {
    title: { en: 'QA process', pt: 'Processo de QA' },
    intro: {
      en: 'How I plan tests, investigate bugs and validate builds, with real cases.',
      pt: 'Como planejo os testes, investigo bugs e valido builds, com casos reais.',
    },
    seeAll: { en: 'See the full process', pt: 'Ver o processo completo' },
  },
  experience: {
    details: { en: 'View responsibilities', pt: 'Ver atividades' },
  },
  recognition: {
    team: { en: 'Team', pt: 'Equipe' },
    video: { en: 'Event coverage (video)', pt: 'Cobertura do evento (vídeo)' },
    testimonial: { en: 'Recommendation', pt: 'Recomendação' },
    original: { en: 'Original recommendation in Portuguese', pt: '' },
    // Shown above the English version, so nobody mistakes it for what was actually written.
    translation: { en: 'Translation of the recommendation above', pt: '' },
    open: { en: 'See photos and team', pt: 'Ver fotos e equipe' },
    excerpt: { en: 'Translated excerpt', pt: '' },
    full: { en: 'Read the full recommendation', pt: 'Ler a recomendação completa' },
    previous: { en: 'Previous photo', pt: 'Foto anterior' },
    next: { en: 'Next photo', pt: 'Próxima foto' },
    photoOf: {
      en: (i: number, total: number) => `Photo ${i} of ${total}`,
      pt: (i: number, total: number) => `Foto ${i} de ${total}`,
    },
  },
  labels: {
    platforms: { en: 'Platforms', pt: 'Plataformas' },
    education: { en: 'Education', pt: 'Formação' },
    certificates: { en: 'Selected certificates', pt: 'Certificados em destaque' },
    otherCertificates: { en: 'Other courses and certificates', pt: 'Outros cursos e certificados' },
    languages: { en: 'Languages', pt: 'Idiomas' },
    conferral: { en: 'Degree conferred', pt: 'Colação de grau' },
    diploma: { en: 'Diploma issued', pt: 'Diploma emitido' },
    viewDiploma: { en: 'View diploma', pt: 'Ver diploma' },
    close: { en: 'Close', pt: 'Fechar' },
    enlarge: { en: 'enlarge', pt: 'ampliar' },
    issued: { en: 'Issued', pt: 'Emitido em' },
    certificateDetails: { en: 'View certificate', pt: 'Ver certificado' },
  },
  contact: {
    title: { en: 'Get in touch', pt: 'Entre em contato' },
    text: {
      en: 'Shall we talk about your Game QA role?',
      pt: 'Vamos conversar sobre a sua vaga de QA de jogos?',
    },
    copyDiscord: { en: 'Copy Discord username', pt: 'Copiar usuário do Discord' },
    discordCopied: { en: 'Discord username copied', pt: 'Usuário do Discord copiado' },
    resume: { en: 'Resume', pt: 'Currículo' },
  },
  footer: {
    updated: {
      en: (date: string) => `Updated ${date}`,
      pt: (date: string) => `Atualizado em ${date}`,
    },
  },
} satisfies Record<string, Record<string, L<unknown>>>;
