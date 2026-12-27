import { categoryInfo, DEFAULT_STUDIO, linkLabel, projectName, testingLabels, type Project } from '../content/projects';
import { reachKindLabel, reachSource, reachValue } from '../content/reach';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Icon } from './Icon';
import styles from './ProjectDetails.module.css';

/**
 * What the dialog of a featured project shows: the product, the challenge, what Giovanni did and the
 * result. The complete list of tests stays closed at the end, for who wants all of it.
 */
export function ProjectDetails({ project }: { project: Project }) {
  const { lang, t } = useLang();
  const name = projectName(project, lang);
  // Platforms the category label already names ("PC/Steam" covers PC and Steam) are not repeated.
  const categoryLabel = t(categoryInfo[project.category].label);
  const meta = [
    categoryLabel,
    ...project.platforms.filter((platform) => !categoryLabel.toLowerCase().includes(platform.toLowerCase())),
    project.studio ?? DEFAULT_STUDIO,
    ...(project.status ? [t(project.status)] : []),
  ];

  return (
    <div className={styles.detail}>
      <p className={styles.meta}>{meta.join(' · ')}</p>

      {project.context && (
        <section>
          <h3>{t(ui.projects.product)}</h3>
          <p>{t(project.context)}</p>
        </section>
      )}

      {project.caseStudy && (
        <section>
          <h3>{t(ui.projects.challenge)}</h3>
          <p>{t(project.caseStudy.challenge)}</p>
        </section>
      )}

      {project.contribution && (
        <section>
          <h3>{t(ui.projects.contribution)}</h3>
          <ul>
            {t(project.contribution).map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      )}

      {project.caseStudy && (
        <section>
          <h3>{t(ui.projects.result)}</h3>
          <p>{t(project.caseStudy.result)}</p>
        </section>
      )}

      {project.reach && (
        <p className={styles.reach}>
          {project.reach.map((r) => (
            <span key={r.kind}>
              <strong>{reachValue(r, lang)}</strong> {t(reachKindLabel[r.kind])}
            </span>
          ))}
          <span className={styles.source}>{reachSource(project.reach, lang)}</span>
        </p>
      )}

      {project.detail && (
        <details className="disclosure">
          <summary>{t(ui.projects.scopeFull)}</summary>
          <div className={`disclosure-body ${styles.scope}`}>
            <ul>
              {t(project.detail).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p>{project.testing.map((type) => t(testingLabels[type])).join(' · ')}</p>
            {project.compliance && (
              <p>
                <strong>{t(ui.projects.compliance)}</strong> {t(project.compliance)}
              </p>
            )}
          </div>
        </details>
      )}

      {project.links && project.links.length > 0 && (
        <p className={styles.links}>
          {project.links.map((url) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} — ${t(linkLabel(url).long)} ${t(ui.a11y.newTab)}`}
            >
              {t(linkLabel(url).short)}
              <Icon name="external" size={15} />
            </a>
          ))}
        </p>
      )}
    </div>
  );
}
