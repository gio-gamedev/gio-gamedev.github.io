import { appCount, featuredProjects, gameCount, projectKey } from '../content/projects';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { pagePath } from '../i18n/routes';
import { Icon } from './Icon';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';
import styles from './Projects.module.css';

export function Projects() {
  const { lang, t } = useLang();

  return (
    <Section id="projects" title={t(ui.sections.projects)} subtitle={t(ui.sections.projectsSubtitle)}>
      <ul className={styles.featured}>
        {featuredProjects.map((project) => (
          <li key={projectKey(project)}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      {/* Every title, with a platform filter, lives on its own page. */}
      <div className={`box ${styles.more}`}>
        <div>
          <h3 className={styles.moreTitle}>{t(ui.projects.catalogTitle)}</h3>
          <p className={styles.moreSummary}>{t(ui.projects.catalogSummary)(gameCount, appCount)}</p>
        </div>
        <a className="btn btn-ghost" href={pagePath(lang, 'projects')}>
          {t(ui.projects.seeAll)}
          <Icon name="arrowRight" size={16} />
        </a>
      </div>
    </Section>
  );
}
