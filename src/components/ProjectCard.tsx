import { categoryInfo, linkLabel, pageOf, projectName, type Project } from '../content/projects';
import { reachKindLabel, reachValue } from '../content/reach';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Cover } from './Cover';
import { Icon } from './Icon';
import { Popup } from './Popup';
import { ProjectDetails } from './ProjectDetails';
import styles from './ProjectCard.module.css';

/**
 * Featured project: cover, platform, the one line that says what Giovanni did and the public number.
 * The product, the challenge, the result and the source of the number open in a dialog.
 */
export function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useLang();
  const name = projectName(project, lang);
  const url = pageOf(project);
  const category = t(categoryInfo[project.category].label);
  // Platforms already named by the category ("Roblox", "Fortnite") are not repeated.
  const platforms = project.platforms.filter((platform) => !category.toLowerCase().includes(platform.toLowerCase()));
  const meta = [
    platforms.length > 0 ? `${category} (${platforms.join(', ')})` : category,
    ...(project.studio ? [project.studio] : []),
  ];

  return (
    <article className={`box ${styles.card}`}>
      <div className={styles.media}>
        <Cover project={project} sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1000px) 46vw, 380px" />
      </div>

      <div className={styles.head}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.meta}>{meta.join(' · ')}</p>
      </div>

      <p className={styles.contribution}>{project.contribution && t(project.contribution)[0]}</p>

      {/* Always rendered: an empty row keeps the links aligned with the cards beside it. */}
      <p className={styles.reach}>
        {project.reach
          ? project.reach.map((r) => (
              <span key={r.kind}>
                <strong>{reachValue(r, lang)}</strong> {t(reachKindLabel[r.kind])}
              </span>
            ))
          : project.status && t(project.status)}
      </p>

      <div className={styles.footer}>
        <Popup label={t(ui.projects.details)} about={name} title={name}>
          <ProjectDetails project={project} />
        </Popup>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} — ${t(linkLabel(url).long)} ${t(ui.a11y.newTab)}`}
          >
            {t(linkLabel(url).short)}
            <Icon name="external" size={15} />
          </a>
        )}
      </div>
    </article>
  );
}
