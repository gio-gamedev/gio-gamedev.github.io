import { brandLogos, otherBrands, projectSlug } from '../content/projects';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { pagePath } from '../i18n/routes';
import { Section } from './Section';
import styles from './BrandStrip.module.css';

/**
 * Every brand at once: the official logos in their own colors, each one a link to the title Giovanni tested, and
 * the remaining names in one line. The name goes as text next to each logo, for screen readers and resume parsers.
 */
export function BrandStrip() {
  const { lang, t } = useLang();

  return (
    <Section id="brands" title={t(ui.projects.brands)} subtitle={t(ui.projects.brandsSubtitle)}>
      <ul className={styles.list}>
        {brandLogos.map(({ name, file, shape, project }) => (
          <li key={name}>
            <a href={`${pagePath(lang, 'projects')}#p-${projectSlug(project)}`} title={name}>
              <img
                className={styles[shape]}
                src={`${import.meta.env.BASE_URL}brands/${file}`}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span className="sr-only">{name}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.others}>
        {t(ui.projects.otherBrands)} {new Intl.ListFormat(lang === 'pt' ? 'pt-BR' : 'en').format(otherBrands)}
      </p>
    </Section>
  );
}
