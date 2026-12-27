import { practiceAreas } from '../content/practice';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { pagePath } from '../i18n/routes';
import { Icon } from './Icon';
import { Section } from './Section';
import styles from './PracticeTeaser.module.css';

/** The way from the home page to "QA process": three subjects, one line each. */
export function PracticeTeaser() {
  const { lang, t } = useLang();

  return (
    <Section id="practice" title={t(ui.practice.title)} subtitle={t(ui.practice.intro)}>
      <ul className={styles.list}>
        {practiceAreas.slice(0, 3).map((area) => (
          <li key={area.id}>
            <h3>
              <a href={`${pagePath(lang, 'practice')}#${area.id}`}>{t(area.title)}</a>
            </h3>
            <p className={styles.text}>{t(area.summary)}</p>
          </li>
        ))}
      </ul>
      <p className={styles.all}>
        <a className="btn btn-ghost" href={pagePath(lang, 'practice')}>
          {t(ui.practice.seeAll)}
          <Icon name="arrowRight" size={16} />
        </a>
      </p>
    </Section>
  );
}
