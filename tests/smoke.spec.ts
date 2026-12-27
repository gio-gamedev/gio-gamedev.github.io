import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** The "QA process" page is hidden while it is reworked; keep in step with showPractice in vite.config.ts. */
const SHOW_PRACTICE = false;

const pages = [
  {
    path: '/',
    lang: 'en',
    title: 'Game QA Analyst',
    section: 'Selected QA projects',
    skills: 'Skills',
    cv: '/curriculo/Giovanni%20Mariano%20-%20Game%20QA%20-%20Resume%20EN',
    caixa: 'CAIXA Universe',
    minutes: '110M+',
    contribution: 'My contribution',
    details: 'View details',
    english: 'English, B1 intermediate (EF SET)',
    apps: '81 games tested',
    catalogSummary: '85 titles: 81 games and 4 web apps',
    partners: 'Platforms and stores',
    conferral: 'Feb 22, 2019',
    original: 'Original recommendation in Portuguese',
    challenge: 'Challenge',
  },
  {
    path: '/pt/',
    lang: 'pt-BR',
    title: 'Game QA Analyst',
    section: 'Projetos de QA em destaque',
    skills: 'Competências',
    cv: '/curriculo/Giovanni%20Mariano%20-%20Game%20QA%20-%20Curriculo%20PT',
    caixa: 'Universo CAIXA',
    minutes: '110 mi+',
    contribution: 'Minha contribuição',
    details: 'Ver detalhes',
    english: 'Inglês, B1 intermediário (EF SET)',
    apps: '81 jogos testados',
    catalogSummary: '85 títulos: 81 jogos e 4 aplicações web',
    partners: 'Plataformas e lojas',
    conferral: '22/02/2019',
    original: null,
    challenge: 'Desafio',
  },
];

const galleries = [
  {
    path: '/projects/',
    lang: 'en',
    title: 'QA projects',
    showAll: /^See all \d+ games/,
    other: '/pt/projetos/',
    switchTo: 'PT – Português',
    less: /^Show fewer/,
    publishing: /Publishing and ports/,
  },
  {
    path: '/pt/projetos/',
    lang: 'pt-BR',
    title: 'Projetos de QA',
    showAll: /^Ver os \d+ jogos/,
    other: '/projects/',
    switchTo: 'EN – English',
    less: /^Mostrar menos/,
    publishing: /Publicação e portes/,
  },
];

/** 85 unique titles: 81 games and 4 web apps (Island Defense is the old name of Coconuts vs Pirates). */
const TITLES = 85;

const QUOTE =
  'Trabalho com o Giovanni há anos e posso atestar sobre sua paixão por jogos e qualidade. É uma grande facilidade trabalhar com ele, visto que é solícito, proativo e muito dedicado com o que faz. Me ajudou muito a crescer e trabalhar melhor em equipe, admiro sua organização, responsabilidade e tato com os times.';

/** Retired positioning, totals, samples, the 2022 assessment and unconfirmed figures: none may come back. */
const forbidden = [
  'Senior',
  'Target roles',
  'Cargos-alvo',
  '11M+',
  '11 mi+',
  '280M',
  '280 mi',
  'Skyline Drift',
  'QA-1042',
  'Goal Rush',
  '1.9.0-rc3',
  'FICTIONAL',
  'avaliacao-qa-2022',
  'QA Evidence',
  'Evidência de QA',
  'Alpha Season',
  '4–6',
  '4–8',
  'comprova o produto',
  'confirms the product',
  'Translated from Portuguese',
  'English (A2)',
  'Inglês (A2)',
  // Removed from the catalog on 2026-09-16.
  'Sugar Rush',
  'Barcelona Card Game',
  'COB Sports Legends',
  // Retired wording: the rounded count, the yearly average, the remote-only location, the defensive
  // notes, the 3v3 multiplayer claim and the links that were taken out.
  '90+',
  '80+',
  'games per year',
  'jogos por ano',
  'Remote from Brazil',
  'Remoto, do Brasil',
  'não indicam contrato',
  'not to a contract',
  'does not assess speaking',
  'não avalia fala',
  '3v3 multiplayer',
  'multiplayer 3v3',
  'artstation',
  // Wording that explained itself instead of presenting Giovanni.
  'without naming the games',
  'sem citar jogos',
  'where it made sense',
  'quando fazia sentido',
  'college project',
  'projeto da faculdade',
  // Removed at his request on 2026-12-26: the phone number, and C# as a Unity skill.
  '99975',
  'Unity (C#)',
  // Not something he did on Sportia (confirmed by him on 2026-12-26).
  'playtest',
  // Page names he turned down.
  'Como testo',
  'O que eu jogo',
  'What I play',
  // Slogans: the first line states experience instead.
  'bugs before the players',
  'bugs antes dos jogadores',
  'updated live',
  'atualizada ao vivo',
  'release planned for 2027',
  'lançamento previsto para 2027',
  // Removed on 2026-09-16: a five-hour course that added little to the positioning, and the whole
  // Academic projects section, now that professional experience carries the résumé on its own.
  'Automated Tests + Complete Software Testing Course',
  'Testes Automáticos + Curso Completo',
  'Academic Projects',
  'Academic projects',
  'Projetos Acadêmicos',
  'Projetos acadêmicos',
  'Coração do Inverno',
  'Coffee Rush',
  'Mind Buster',
  'Game Island',
  // Removed on 2026-12-26: the portfolio targets QA roles, not leadership ones.
  'Lead QA',
  'team of four.',
  'equipe de quatro pessoas',
  // Removed on 2026-12-27: the text shows strengths only, without qualifiers that lower the profile.
  'four to five people',
  'quatro a cinco pessoas',
  '(iniciante)',
  '(beginner)',
  'com.hermitcrabstudio.f2p.rl',
  'gamescom.global',
];

async function expectNoConsoleErrors(tab: Page, path: string, check: () => Promise<void>) {
  const errors: string[] = [];
  tab.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
  tab.on('pageerror', (error) => errors.push(error.message));
  await tab.goto(path);
  await check();
  await tab.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
}

async function expectNoAxeViolations(tab: Page) {
  const results = await new AxeBuilder({ page: tab }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
}

/** Opens a dialog from its button with the keyboard, then closes it with Escape. */
async function expectDialogRoundTrip(tab: Page, opener: ReturnType<Page['locator']>) {
  await opener.focus();
  await tab.keyboard.press('Enter');
  const dialog = tab.locator('dialog[open]');
  await expect(dialog).toHaveCount(1);
  await expect(dialog.locator('img')).toBeVisible();
  await tab.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(opener).toBeFocused();
}

const visibleTiles = (tab: Page) => tab.locator('#gallery article:visible');
/** Each title carries its id once, under its main platform, whether its row is open or not. */
const allTiles = (tab: Page) => tab.locator('#gallery article[id^="p-"]');

/**
 * Every title is prerendered, with one row per platform in view; the filter answers once the
 * page's own code has hydrated it, so interaction tests wait for that first.
 */
async function openGallery(tab: Page, path: string) {
  await tab.goto(path);
  await tab.waitForLoadState('networkidle');
}

for (const page of pages) {
  test.describe(`page ${page.path}`, () => {
    test('renders the prerendered content without console errors', async ({ page: tab }) => {
      await expectNoConsoleErrors(tab, page.path, async () => {
        await expect(tab.locator('html')).toHaveAttribute('lang', page.lang);
        // One h1: the name first, the job title right under it.
        const h1 = tab.getByRole('heading', { level: 1 });
        await expect(h1).toContainText('Giovanni da Silva Mariano');
        await expect(h1).toContainText(page.title);
        await expect(tab.locator('#top')).toContainText(page.title);
        await expect(tab.getByRole('heading', { name: page.section })).toBeVisible();
      });
    });

    for (const theme of ['dark', 'light'] as const) {
      test(`has no WCAG A/AA violations in the ${theme} theme`, async ({ page: tab }) => {
        await tab.addInitScript((value) => localStorage.setItem('theme', value), theme);
        await tab.goto(page.path);
        await expect(tab.locator('html')).toHaveAttribute('data-theme', theme);
        await expectNoAxeViolations(tab);
      });
    }

    test('serves its resume as a PDF, and the hero downloads it', async ({ page: tab, request }) => {
      const pdf = await request.get(`${page.cv}.pdf`);
      expect(pdf.status()).toBe(200);
      expect(pdf.headers()['content-type']).toContain('pdf');

      await tab.goto(page.path);
      await expect(tab.locator('#top a[download]')).toHaveAttribute('href', `${page.cv}.pdf`);
    });

    test('every in-page link points to an existing section', async ({ page: tab }) => {
      await tab.goto(page.path);
      const missing = await tab
        .locator('a[href^="#"]')
        .evaluateAll((links) =>
          links.map((a) => a.getAttribute('href')!.slice(1)).filter((id) => id && !document.getElementById(id)),
        );
      expect(missing).toEqual([]);
      await expect(tab.locator('#evidence')).toHaveCount(0);
    });

    test('has 6 featured projects, Sportia first, each with a contribution and one public link', async ({
      page: tab,
    }) => {
      await tab.goto(page.path);
      const cards = tab.locator('#projects article');
      await expect(cards).toHaveCount(6);
      await expect(cards.first().getByRole('heading', { level: 3 })).toHaveText('Sportia');
      await expect(tab.locator('#projects article img:not([aria-hidden="true"])')).toHaveCount(6);
      // On the card: one line and one link. The contribution and the source are in the dialog.
      await expect(cards.locator('dialog').getByText(page.contribution, { exact: true })).toHaveCount(6);
      await expect(cards.locator('a[href^="https://"]:not(dialog a)')).toHaveCount(6);
      await expect(tab.locator('#projects')).not.toContainText(page.caixa);
      const football = cards.filter({ hasText: 'Football Tycoon' });
      await expect(football).toContainText(page.minutes);
      await expect(football).toContainText('fortnite.gg');
    });

    test('opens the full QA scope of a project in a dialog, and closes it with Escape', async ({ page: tab }) => {
      await tab.goto(page.path);
      await tab.waitForLoadState('networkidle');
      const opener = tab.locator('#projects button[aria-haspopup="dialog"]').first();
      await expect(opener).toContainText(page.details);
      await opener.focus();
      await tab.keyboard.press('Enter');
      const dialog = tab.locator('dialog[open]');
      await expect(dialog).toHaveCount(1);
      // Sportia is first: its dialog carries the scope that does not fit on the card.
      await expect(dialog).toContainText('Sportia');
      await expect(dialog.getByRole('heading', { level: 3 })).not.toHaveCount(0);
      await tab.keyboard.press('Escape');
      await expect(tab.locator('dialog[open]')).toHaveCount(0);
      await expect(opener).toBeFocused();
    });

    test('lists the skills in their own section', async ({ page: tab }) => {
      await tab.goto(page.path);
      await expect(tab.getByRole('heading', { level: 2, name: page.skills })).toBeVisible();
      // Eight blocks (platforms and stores are one of them), and the toolkit no longer sits inside
      // the experience section.
      await expect(tab.locator('#skills > div > ul > li')).toHaveCount(8);
      await expect(tab.locator('#experience')).not.toContainText('Jira');
    });

    test('links to the full catalog, which still lists CAIXA', async ({ page: tab }) => {
      await tab.goto(page.path);
      await tab.locator('#projects a.btn').click();
      await expect(tab.locator('#gallery header')).toContainText(String(TITLES));
      await expect(tab.getByRole('heading', { level: 3, name: page.caixa })).toBeVisible();
    });

    test('every main brand leads to its entry in the catalog', async ({ page: tab }) => {
      await tab.goto(page.path);
      await expect(tab.locator('#top li img')).toHaveCount(0);
      const hrefs = await tab.locator('#brands li a[href*="#p-"]').evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href));
      expect(hrefs).toHaveLength(16);
      await tab.goto(hrefs[0]);
      const missing = await tab.evaluate(
        (ids) => ids.filter((id) => !document.getElementById(id)),
        hrefs.map((href) => href.split('#')[1]),
      );
      expect(missing).toEqual([]);
    });

    test('sums up the current role in four lines, with eight short bullets in the dialog', async ({ page: tab }) => {
      await tab.goto(page.path);
      const job = tab.locator('#experience ol > li').first();
      await expect(job.locator('ul:not(dialog ul) > li')).toHaveCount(4);
      await expect(job.locator('dialog ul > li')).toHaveCount(8);
      const longest = await job.locator('dialog ul > li').evaluateAll((els) => Math.max(...els.map((el) => el.textContent!.split(/\s+/).length)));
      expect(longest).toBeLessThanOrEqual(35);
    });

    test('opens a mini case study for Sportia, with a challenge and a result', async ({ page: tab }) => {
      await tab.goto(page.path);
      await tab.waitForLoadState('networkidle');
      await tab.locator('#projects article', { hasText: 'Sportia' }).getByRole('button', { name: page.details }).click();
      const dialog = tab.locator('dialog[open]');
      await expect(dialog).toContainText(page.challenge);
      await expect(dialog.getByRole('heading', { level: 3 })).toHaveCount(4);
    });

    test('shows the same total in the hero and in the catalog, and separates brands from platforms', async ({
      page: tab,
    }) => {
      await tab.goto(page.path);
      // The hero counts only the games; the catalog block says how the total splits into games and web apps.
      await expect(tab.locator('#top')).toContainText(page.apps);
      await expect(tab.locator('#projects')).toContainText(page.catalogSummary);
      // Brands and publishing channels are never mixed in one list.
      await expect(tab.locator('#projects')).not.toContainText(page.partners);
      await expect(tab.locator('#brands')).not.toContainText(page.partners);
      await expect(tab.locator('#skills')).toContainText(page.partners);
    });

    test('goes from the experience to the projects, the brands and the skills', async ({ page: tab }) => {
      await tab.goto(page.path);
      const order = await tab
        .locator('#top, #brands, #experience, #skills, #projects, #practice, #recognition, #education')
        .evaluateAll((els) => els.map((el) => el.id));
      expect(order).toEqual(['top', 'experience', 'projects', 'brands', 'skills', ...(SHOW_PRACTICE ? ['practice'] : []), 'recognition', 'education']);
      // Every brand in view, with nothing behind a click: a logo that loads, or its name below.
      const logos = tab.locator('#brands li img');
      await expect(logos).toHaveCount(16);
      for (const logo of await logos.all()) {
        await logo.scrollIntoViewIfNeeded();
        await expect.poll(() => logo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
      }
      await expect(tab.locator('#brands [aria-haspopup]')).toHaveCount(0);
      for (const name of ['Warner Music Group', 'UOL', 'Dungeon Siege', 'Hello Kitty']) await expect(tab.locator('#brands')).toContainText(name);
    });

    test('credits the Testathon team, shows the photos and quotes the testimonial exactly', async ({ page: tab }) => {
      await tab.goto(page.path);
      await tab.waitForLoadState('networkidle');
      // The team is credited by first name only, with no link out of the page.
      await expect(tab.locator('#recognition dialog ul li')).toHaveCount(6);
      await expect(tab.locator('#recognition dialog ul li a')).toHaveCount(0);
      await expect(tab.locator('#recognition dialog ul')).not.toContainText('Farah');
      const quote = tab.locator('#recognition blockquote');
      await expect(quote).toHaveAttribute('lang', 'pt-BR');
      await expect(quote).toHaveText(QUOTE);
      await expect(tab.locator('#recognition figure:has(blockquote) img')).toHaveCount(0);
      if (page.original) await expect(tab.locator('#recognition')).toContainText(page.original);
      // The sentence on the page is word for word from the recommendation (its translation in English).
      const excerpt = (await tab.locator('#recognition figure > p').first().textContent())!.trim().slice(1, -1);
      expect(await tab.locator('#recognition dialog').first().textContent()).toContain(excerpt);

      // The photo opens the gallery.
      await expectDialogRoundTrip(tab, tab.locator('#recognition button[aria-haspopup="dialog"]').first());
    });

    test('the Testathon gallery steps between the three photos', async ({ page: tab }) => {
      await tab.goto(page.path);
      await tab.waitForLoadState('networkidle');
      await tab.locator('#recognition article button[aria-haspopup="dialog"]').click();
      const dialog = tab.locator('dialog[open]');
      await expect(dialog).toHaveCount(1);
      const shown = await dialog.locator('img').getAttribute('src');
      await tab.keyboard.press('ArrowRight');
      await expect(dialog.locator('img')).not.toHaveAttribute('src', shown ?? '');
      await expect(dialog.locator('p[aria-live]')).toContainText('2');
      await tab.keyboard.press('Escape');
      await expect(tab.locator('dialog[open]')).toHaveCount(0);
    });

    test('shows the English level with the link to the certificate', async ({ page: tab }) => {
      await tab.goto(page.path);
      const education = tab.locator('#education');
      await expect(education).toContainText(page.english);
      await expect(education).toContainText('B1 Intermediate');
      await expect(education.locator('a[href="https://cert.efset.org/zCsGzw"]')).toHaveCount(1);
    });

    test('opens a diploma in a dialog that closes with Escape', async ({ page: tab }) => {
      await tab.goto(page.path);
      // The dialog only answers once the page has hydrated.
      await tab.waitForLoadState('networkidle');
      const opener = tab.locator('#education button[aria-haspopup="dialog"]').first();
      await opener.focus();
      await tab.keyboard.press('Enter');
      await expect(tab.locator('dialog[open]')).toContainText(page.conferral);
      await tab.keyboard.press('Escape');
      await expect(opener).toBeFocused();
      await expectDialogRoundTrip(tab, opener);
    });

    test('lists Discord in the contact section', async ({ page: tab }) => {
      await tab.goto(page.path);
      await expect(tab.locator('#contact')).toContainText('Discord: giogamedev');
    });
  });
}

for (const gallery of galleries) {
  test.describe(`gallery ${gallery.path}`, () => {
    test('lists every title once, without console errors', async ({ page: tab }) => {
      await expectNoConsoleErrors(tab, gallery.path, async () => {
        await expect(tab.locator('html')).toHaveAttribute('lang', gallery.lang);
        await expect(tab.getByRole('heading', { level: 1 })).toHaveText(gallery.title);
      });
      await expect(tab.locator('#gallery header')).toContainText(String(TITLES));
      await expect(allTiles(tab)).toHaveCount(TITLES);
      // Three per platform, the single PC title and the four web apps.
      await expect(visibleTiles(tab)).toHaveCount(20);
    });

    test('opens every title of a platform, and all of them add up to the total', async ({ page: tab }) => {
      await openGallery(tab, gallery.path);
      const buttons = tab.getByRole('button', { name: gallery.showAll });
      await expect(buttons).toHaveCount(5);
      for (let left = 5; left > 0; left--) {
        await buttons.first().click();
        await expect(buttons).toHaveCount(left - 1);
      }
      await expect(visibleTiles(tab)).toHaveCount(TITLES);
      await tab.getByRole('button', { name: gallery.less }).first().click();
      await expect(visibleTiles(tab)).toHaveCount(TITLES - 9);
    });

    test('a link to one title opens its platform and shows it', async ({ page: tab }) => {
      await openGallery(tab, `${gallery.path}#p-benfica-football-merge`);
      await expect(tab.locator('#p-benfica-football-merge')).toBeInViewport();
    });

    test('has no duplicated ids', async ({ page: tab }) => {
      await tab.goto(gallery.path);
      const repeated = await tab.locator('[id]').evaluateAll((els) => {
        const ids = els.map((el) => el.id);
        return ids.filter((id, i) => ids.indexOf(id) !== i);
      });
      expect(repeated).toEqual([]);
    });

    test('filters by platform and puts the filter in the URL', async ({ page: tab }) => {
      await openGallery(tab, gallery.path);
      const fortnite = tab.getByRole('button', { name: /^Fortnite\/UEFN/ });
      await fortnite.click();
      await expect(fortnite).toHaveAttribute('aria-pressed', 'true');
      await expect(visibleTiles(tab)).toHaveCount(19);
      await expect(tab).toHaveURL(/\?p=fortnite-uefn/);
      await tab.getByRole('button', { name: gallery.publishing }).click();
      await expect(visibleTiles(tab)).toHaveCount(21);
    });

    test('back and forward step through the filters', async ({ page: tab }) => {
      await openGallery(tab, gallery.path);
      const fortnite = tab.getByRole('button', { name: /^Fortnite\/UEFN/ });
      const roblox = tab.getByRole('button', { name: /^Roblox/ });
      await fortnite.click();
      await roblox.click();
      await expect(tab).toHaveURL(/\?p=roblox$/);
      await tab.goBack();
      await expect(fortnite).toHaveAttribute('aria-pressed', 'true');
      await expect(tab).toHaveURL(/\?p=fortnite-uefn$/);
      await tab.goForward();
      await expect(roblox).toHaveAttribute('aria-pressed', 'true');
    });

    test('has no search field, and a filter picked halfway down brings its list into view', async ({ page: tab }) => {
      await openGallery(tab, gallery.path);
      await expect(tab.locator('#gallery input')).toHaveCount(0);
      await tab.evaluate(() => window.scrollTo({ top: 2000, behavior: 'instant' }));
      await tab.getByRole('button', { name: /^Mobile/ }).click();
      await expect(tab.locator('#group-mobile')).toBeInViewport();
      await expect(tab.locator('#gallery section[aria-labelledby^="group-"]:visible')).toHaveCount(1);
    });

    test('opens what was tested in a featured title, from the catalog too', async ({ page: tab }) => {
      await openGallery(tab, gallery.path);
      await expect(tab.locator('#gallery article button[aria-haspopup="dialog"]')).toHaveCount(6);
      await tab.locator('#p-sportia button[aria-haspopup="dialog"]').click();
      await expect(tab.locator('dialog[open]')).toContainText('Sportia');
      await expectNoAxeViolations(tab);
    });

    test('restores the filters from a shared URL and keeps them when switching language', async ({ page: tab }) => {
      await openGallery(tab, `${gallery.path}?p=fortnite-uefn`);
      await expect(tab.getByRole('button', { name: /^Fortnite\/UEFN/ })).toHaveAttribute('aria-pressed', 'true');
      await tab.getByRole('link', { name: gallery.switchTo }).click();
      await expect(tab).toHaveURL(new RegExp(`${gallery.other.replace(/\//g, '\\/')}\\?p=fortnite-uefn$`));
      await expect(tab.getByRole('button', { name: /^Fortnite\/UEFN/ })).toHaveAttribute('aria-pressed', 'true');
    });

    test('every title in the catalog shows a real cover, never the neutral frame', async ({ page: tab }) => {
      await tab.goto(gallery.path);
      // Since 16/09/2026 every title has an image whose source is recorded; the placeholder that
      // Cover falls back to must not appear. If a title ever loses its cover, this fails.
      await expect(tab.locator('#gallery article span[aria-hidden="true"]')).toHaveCount(0);
      // One foreground image per title (art shown whole adds an aria-hidden blurred backdrop).
      await expect(tab.locator('#gallery article[id^="p-"] img:not([aria-hidden="true"])')).toHaveCount(TITLES);
    });

    test('every srcset width matches the real image width', async ({ page: tab }) => {
      await tab.goto(gallery.path);
      const wrong = await tab.locator('#gallery img[srcset]').evaluateAll(async (images) => {
        const candidates = [
          ...new Set(images.flatMap((img) => (img.getAttribute('srcset') ?? '').split(',').map((c) => c.trim()))),
        ];
        const results = await Promise.all(
          candidates.map(
            (candidate) =>
              new Promise<string | null>((resolve) => {
                const [url, descriptor] = candidate.split(/\s+/);
                const probe = new Image();
                probe.onload = () => resolve(`${probe.naturalWidth}w` === descriptor ? null : `${url}: ${probe.naturalWidth}px, ${descriptor}`);
                probe.onerror = () => resolve(`${url}: failed to load`);
                probe.src = url;
              }),
          ),
        );
        return results.filter(Boolean);
      });
      expect(wrong).toEqual([]);
    });

    for (const theme of ['dark', 'light'] as const) {
      test(`has no WCAG A/AA violations in the ${theme} theme`, async ({ page: tab }) => {
        await tab.addInitScript((value) => localStorage.setItem('theme', value), theme);
        await tab.goto(gallery.path);
        await expect(tab.locator('html')).toHaveAttribute('data-theme', theme);
        await expectNoAxeViolations(tab);
      });
    }

    test('switches language on the same page', async ({ page: tab }) => {
      await openGallery(tab, gallery.path);
      await tab.getByRole('link', { name: gallery.switchTo }).click();
      await expect(tab).toHaveURL(new RegExp(`${gallery.other}$`));
    });
  });
}

for (const [path, title, now] of [
  ['/', 'Gaming background', 'Playing now'],
  ['/pt/', 'Repertório de jogos', 'Jogando agora'],
] as const) {
  test(`${path} closes with three short lines about what he plays`, async ({ page }) => {
    await page.goto(path);
    const gaming = page.locator('#gaming');
    await expect(gaming.getByRole('heading', { level: 2 })).toHaveText(title);
    await expect(gaming.locator('dl > div')).toHaveCount(3);
    await expect(gaming.locator('dl > div').first()).toContainText(now);
    await expect(gaming.locator('dl > div').first()).toContainText('Path of Exile 2');
    await expect(gaming.locator('img')).toHaveCount(0);
    await expect(page.locator('#education ~ section').first()).toHaveAttribute('id', 'gaming');
  });
}

test('the menu links every page and marks the current one', async ({ page }) => {
  await page.goto('/pt/projetos/');
  const nav = page.locator('#site-nav a');
  await expect(nav).toHaveText(['Início', ...(SHOW_PRACTICE ? ['Processo de QA'] : []), 'Projetos', 'Contato']);
  await expect(page.locator('#site-nav a[aria-current="page"]')).toHaveText('Projetos');
  const html = await page.content();
  expect(html).not.toContain('Rascunho');
});

for (const [path, title] of [
  ['/qa-process/', 'QA process'],
  ['/pt/processo-de-qa/', 'Processo de QA'],
] as const) {
  test(`${path} shows every subject, with its details in dialogs and no draft`, async ({ page }) => {
    test.skip(!SHOW_PRACTICE, 'hidden page');
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    const areas = page.locator('#practice article');
    await expect(areas).toHaveCount(5);
    expect(await page.content()).not.toContain('Rascunho');
    await expectNoAxeViolations(page);
    // Checklists, bugs and real cases: in the HTML for who reads the file, on screen after a click.
    const openers = page.locator('#practice button.popup-tile');
    await expect(openers).toHaveCount(8);
    await expect(page.locator('#bug-reports dialog').nth(1)).toBeHidden();
    await page.waitForLoadState('networkidle');
    const crash = page.locator('#bug-reports button.popup-tile').nth(1);
    await crash.click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog.locator('dt')).toHaveCount(6);
    await expectNoAxeViolations(page);
    await page.keyboard.press('Escape');
    await expect(crash).toBeFocused();
  });
}

test('the QA process page leaves no trace while it is hidden', async ({ page, request }) => {
  test.skip(SHOW_PRACTICE, 'the page is public');
  for (const path of ['/', '/pt/', '/projects/', '/pt/projetos/', '/llms.txt', '/sitemap.xml']) {
    const body = await (await request.get(path)).text();
    for (const text of ['processo-de-qa', 'qa-process', 'Processo de QA', 'QA process']) expect(body, path).not.toContain(text);
  }
  await page.goto('/pt/');
  await expect(page.locator('#practice')).toHaveCount(0);
});

test('the home page links three subjects of the test page', async ({ page }) => {
  test.skip(!SHOW_PRACTICE, 'hidden page');
  await page.goto('/pt/');
  const links = page.locator('#practice h3 a');
  await expect(links).toHaveCount(3);
  await links.first().click();
  await expect(page).toHaveURL(/\/pt\/processo-de-qa\/#test-cases$/);
  await expect(page.locator('#test-cases')).toBeInViewport();
});

test('the details in the dialogs are in the HTML before any script runs', async ({ request }) => {
  const home = await (await request.get('/pt/')).text();
  for (const text of ['apoiando a decisão de go/no-go', 'Desenvolvedor Backend (PHP)', 'Minha contribuição', 'Metapeace', 'Teste de Invasão']) {
    expect(home, text).toContain(text);
  }
  if (!SHOW_PRACTICE) return;
  const process = await (await request.get('/pt/processo-de-qa/')).text();
  for (const text of ['Acompanhar o uso de memória', 'Queda de FPS', 'Levantar riscos']) expect(process, text).toContain(text);
});

test('the menu stays on one line right above its breakpoint', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop menu only');
  await page.setViewportSize({ width: 1001, height: 700 });
  for (const path of ['/', '/pt/']) {
    await page.goto(path);
    const heights = await page.locator('#site-nav a').evaluateAll((els) => els.map((el) => el.getClientRects().length && Math.round(el.getBoundingClientRect().height)));
    expect(new Set(heights).size, path).toBe(1);
    expect(heights[0]).toBeLessThan(50);
  }
});

test('drafts of the practice page never reach a published script', async ({ page, request }) => {
  await page.goto('/');
  const entry = await page.locator('script[type="module"][src]').first().getAttribute('src');
  const main = await (await request.get(entry ?? '')).text();
  const chunks = [...new Set(main.match(/[\w-]+\.js/g) ?? [])];
  expect(chunks.length).toBeGreaterThan(1);
  for (const chunk of chunks) {
    const body = await (await request.get(`/assets/${chunk}`)).text();
    expect(body, chunk).not.toContain('pokemon-go-localization');
    if (!SHOW_PRACTICE) expect(body, chunk).not.toContain('Acompanhar o uso de memória');
  }
});

// The English site lives at the root; these are the addresses people type by hand.
for (const [alias, target] of [
  ['/en/', '/'],
  ['/en/projects/', '/projects/'],
  ['/pt/projects/', '/pt/projetos/'],
  ['/projetos/', '/pt/projetos/'],
  ['/pt-br/', '/pt/'],
] as const) {
  test(`${alias} forwards to ${target} instead of a dead end`, async ({ page, request, baseURL }) => {
    const response = await request.get(alias);
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain('name="robots" content="noindex"');
    expect(body).toContain(`href="https://gio-gamedev.github.io${target}"`);

    await page.goto(alias);
    await expect(page).toHaveURL(new URL(target, baseURL).toString());
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
}

test('language switch keeps the reader on the same section', async ({ page }) => {
  await page.goto('/#experience');
  const link = page.getByRole('link', { name: 'PT – Português' });
  // The section is added to the link once the page has hydrated.
  await expect(link).toHaveAttribute('href', /#experience$/);
  await link.click();
  await expect(page).toHaveURL(/\/pt\/#experience$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
});

test('no page scrolls sideways on a 320 px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ['/', '/pt/', '/projects/', '/pt/projetos/']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
  }
});

test('theme toggle switches theme and remembers the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', { name: 'Toggle light or dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('first visit follows the system theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('never ships retired content, unconfirmed figures or the 2022 assessment', async ({ page, request }) => {
  for (const path of ['/', '/pt/', '/projects/', '/pt/projetos/', '/llms.txt', '/resume.json']) {
    const body = await (await request.get(path)).text();
    for (const text of forbidden) expect(body, `${path} contains "${text}"`).not.toContain(text);
  }
  expect((await request.get('/docs/avaliacao-qa-2022-anonimizada.pdf')).headers()['content-type'] ?? '').not.toContain('pdf');

  // Not just the HTML: every published script too.
  await page.goto('/');
  const urls = await page
    .locator('script[src], link[rel="modulepreload"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute('src') ?? el.getAttribute('href') ?? ''));
  expect(urls.length).toBeGreaterThan(0);
  for (const url of urls) {
    const body = await (await request.get(url)).text();
    for (const text of forbidden) expect(body, `${url} contains "${text}"`).not.toContain(text);
  }
});

test('machine-readable files and sitemap are served', async ({ request }) => {
  const resume = await (await request.get('/resume.json')).json();
  expect(resume.basics.name).toBe('Giovanni da Silva Mariano');
  expect(resume.basics.label).toBe('Game QA Analyst');
  expect(resume.basics.profiles.map((p: { network: string }) => p.network)).toContain('Discord');
  expect(resume.projects).toHaveLength(6);
  expect(resume.projects[0].name).toBe('Sportia');
  expect(JSON.stringify(resume.languages)).toContain('B1 intermediate (EF SET)');
  const llms = await (await request.get('/llms.txt')).text();
  expect(llms).toContain('# Giovanni da Silva Mariano — Game QA Analyst');
  expect(llms).toContain('Logic Pic (Mobile, Space Bit Games)');
  expect(llms).toContain('fortnite.gg');
  expect(llms).toContain('Discord: giogamedev');
  expect(llms).toContain('cert.efset.org/zCsGzw');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(SHOW_PRACTICE ? 6 : 4);
  expect(sitemap).toContain('/pt/projetos/');
});
