import { useEffect, useRef, useState } from 'react';
import {
  appCount,
  categories,
  categoryInfo,
  categoryNote,
  categoryScope,
  gameCount,
  isFeatured,
  linkLabel,
  projectKey,
  projectName,
  projectSlug,
  projects,
  samePlatforms,
  testingLabels,
  type Category,
  type Project,
} from '../content/projects';
import { reachKindLabel, reachSource, reachValue } from '../content/reach';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Cover } from './Cover';
import { FilterChips } from './FilterChips';
import { Icon } from './Icon';
import { Popup } from './Popup';
import { ProjectDetails } from './ProjectDetails';
import { Section } from './Section';
import styles from './ProjectGallery.module.css';

type Filter = Category | 'all';

/** "Regression" → "regression", while "UX" and "FTUE" stay as they are. */
const midSentence = (label: string) => (/^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label);

/** Titles shown per platform before "See all": one row on a computer. A row of four is not cut for one title. */
const PREVIEW = 3;
const FULL_ROW = 4;

/** URL value of a platform filter: "fortnite-uefn", "the-sandbox" (the same in both languages). */
const slugOf = (category: Category) => category.toLowerCase().replace(/[^a-z]+/g, '-');

// Featured first, then by public reach, then in the order of the catalog.
const firstReach = (p: Project) => {
  const first = p.reach?.[0];
  return first && first.kind !== 'rating' ? first.count : 0;
};
const order = (a: Project, b: Project) =>
  Number(isFeatured(b)) - Number(isFeatured(a)) || firstReach(b) - firstReach(a);

const groups = categories.map((category) => ({
  category,
  slug: slugOf(category),
  items: projects.filter((p) => p.category === category).toSorted(order),
}));

const allReach = projects.flatMap((p) => p.reach ?? []);

const urlFor = (filter: Filter) => `${location.pathname}${filter === 'all' ? '' : `?p=${slugOf(filter)}`}`;
// Lets the header update its language links, which carry the filter along.
const announce = () => window.dispatchEvent(new Event('urlchange'));

/**
 * Every title by platform: on the left what is tested there, on the right the games. One control only, the
 * platform filter, which has a shareable URL (?p=).
 */
export function ProjectGallery() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState<Filter>('all');
  const [expanded, setExpanded] = useState<ReadonlySet<Category>>(new Set());
  const [ready, setReady] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  // The filter in the URL is read after hydration, so the prerendered page (all platforms) matches the first
  // client render. Back and forward restore it too.
  // The URL only exists in the browser, so setting state here is the point of the effect.
  // oxlint-disable react/set-state-in-effect
  useEffect(() => {
    const readUrl = () => {
      const value = new URLSearchParams(location.search).get('p');
      setFilter(categories.find((c) => slugOf(c) === value) ?? 'all');
    };
    readUrl();
    // A link to one title (from the brands on the home page) opens its platform, so it is in view.
    const target = projects.find((p) => location.hash === `#p-${projectSlug(p)}`);
    if (target) setExpanded(new Set([target.category]));
    setReady(true);
    window.addEventListener('popstate', readUrl);
    return () => window.removeEventListener('popstate', readUrl);
  }, []);
  // oxlint-enable react/set-state-in-effect

  // The browser looked for the title before its platform was open, so go to it now.
  useEffect(() => {
    if (ready && location.hash.startsWith('#p-')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [ready]);

  const choose = (next: Filter) => {
    if (next === filter) return;
    setFilter(next);
    history.pushState(null, '', urlFor(next));
    announce();
    // Halfway down the page, the new list would start above the screen.
    const list = listRef.current;
    if (list && list.getBoundingClientRect().top < 0) list.scrollIntoView();
  };

  const toggle = (category: Category) =>
    setExpanded((open) => {
      const next = new Set(open);
      if (!next.delete(category)) next.add(category);
      return next;
    });

  return (
    <Section id="gallery" level={1} title={t(ui.gallery.title)} subtitle={t(ui.gallery.intro)(gameCount, appCount)}>
      <div className={styles.toolbar}>
        <FilterChips
          label={t(ui.gallery.filters)}
          value={filter}
          onChange={choose}
          options={(['all', ...categories] as Filter[]).map((f) => ({
            value: f,
            label: f === 'all' ? t(ui.gallery.all) : t(categoryInfo[f].label),
          }))}
        />
      </div>

      <div ref={listRef} className={styles.list}>
        {groups.map(({ category, slug, items }) => {
          const name = t(categoryInfo[category].label);
          const note = categoryNote[category];
          const long = filter === 'all' && items.length > FULL_ROW;
          const open = !long || expanded.has(category);
          return (
            <section
              key={category}
              className={`box ${styles.group}`}
              hidden={filter !== 'all' && filter !== category}
              aria-labelledby={`group-${slug}`}
            >
              <div className={styles.about}>
                <h2 id={`group-${slug}`} className={styles.groupTitle}>
                  {name}
                </h2>
                {items.length > 1 && <p>{t(category === 'Applications' ? ui.gallery.apps : ui.gallery.games)(items.length)}</p>}
                <p className={styles.scope}>
                  <strong>{t(ui.gallery.tests)}</strong> {categoryScope[category].map((type) => midSentence(t(testingLabels[type]))).join(', ')}
                </p>
                {note && <p className={styles.note}>{t(note)}</p>}
              </div>

              <ul className={styles.grid} data-count={items.length <= FULL_ROW ? items.length : undefined}>
                {items.map((p, i) => (
                  <li key={projectKey(p)} hidden={!open && i >= PREVIEW}>
                    <Tile project={p} withContext={items.length === 1} />
                  </li>
                ))}
              </ul>

              {long && (
                <button type="button" className={`btn btn-ghost ${styles.more}`} aria-expanded={open} onClick={() => toggle(category)}>
                  {open ? t(ui.gallery.showLess) : t(ui.gallery.showAll)(items.length)}
                  <span className="sr-only">: {name}</span>
                </button>
              )}
            </section>
          );
        })}
      </div>

      <p className={styles.source}>{reachSource(allReach, lang)}</p>
    </Section>
  );
}

function Tile({ project, withContext }: { project: Project; withContext: boolean }) {
  const { lang, t } = useLang();
  const name = projectName(project, lang);
  const links = project.links ?? [];
  // Only what the platform heading does not already say.
  const meta = [
    ...(samePlatforms(project) ? [] : project.platforms),
    ...(project.studio ? [project.studio] : []),
    ...(project.origin ? [t(ui.projects.byOrigin)(project.origin)] : []),
    ...(project.aka ? [t(ui.projects.formerly)(project.aka)] : []),
    ...(project.flags?.includes('LiveOps') ? ['LiveOps'] : []),
  ];

  return (
    <article className={styles.tile} id={`p-${projectSlug(project)}`}>
      <div className={styles.media}>
        <Cover project={project} sizes="(max-width: 560px) 38vw, (max-width: 1000px) 46vw, 250px" />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        {meta.length > 0 && <p className={styles.meta}>{meta.join(' · ')}</p>}
        {project.reach?.map((r) => (
          <p key={r.kind} className={styles.meta}>
            <strong>{reachValue(r, lang)}</strong> {t(reachKindLabel[r.kind])}
          </p>
        ))}
        {project.status && <p className={styles.meta}>{t(project.status)}</p>}
        {/* The only title of its platform has the room for a line about the game. */}
        {withContext && project.context && <p className={styles.context}>{t(project.context)}</p>}
        {(project.contribution || links.length > 0) && (
          <div className={styles.links}>
            {project.contribution && (
              <Popup label={t(ui.projects.details)} about={name} title={name}>
                <ProjectDetails project={project} />
              </Popup>
            )}
            {links.map((url) => (
              <a
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} — ${t(linkLabel(url).long)} ${t(ui.a11y.newTab)}`}
              >
                {t(linkLabel(url).short)}
                <Icon name="external" size={12} />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
