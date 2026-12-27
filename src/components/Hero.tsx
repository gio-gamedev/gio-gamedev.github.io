import { heroFacts, profile } from '../content/profile';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Abbr } from './Abbr';
import { Icon } from './Icon';
import styles from './Hero.module.css';

/**
 * Who this is, what he does and the resume, with a small photo by the name. Email, location, brands and
 * game covers have their own places further down, so the first screen has one thing to read.
 */
export function Hero() {
  const { t } = useLang();
  const { links } = profile;
  const cv = t(profile.cv);

  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.layout}`}>
        <div>
          <div className={styles.intro}>
            <img
              className={styles.photo}
              src={profile.avatar}
              srcSet={profile.avatarSrcSet}
              sizes="152px"
              alt={t(ui.hero.photo)}
              width={480}
              height={480}
              fetchPriority="high"
            />
            <h1 id="hero-title">
              <span className={styles.name}>{profile.name}</span>
              <span className={styles.role}>{t(profile.title)}</span>
            </h1>
          </div>

          <p className={styles.hook}>
            <Abbr text={t(profile.hook)} />
          </p>
          <p className={styles.headline}>
            <Abbr text={t(profile.headline)} />
          </p>

          <div className={styles.ctas}>
            <a
              className="btn btn-primary"
              href={encodeURI(cv)}
              download={cv.split('/').pop()}
              aria-label={t(ui.hero.resumeLabel)}
            >
              <Icon name="download" size={18} />
              {t(ui.hero.resume)}
            </a>
            <a className="btn btn-ghost" href="#projects">
              {t(ui.hero.projects)}
            </a>
            <a className={styles.linkedin} href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
              <span className="sr-only"> {t(ui.a11y.newTab)}</span>
            </a>
          </div>

          <p className={styles.availability}>
            {t(profile.region)} · {t(profile.availability)}
          </p>
        </div>

        <ul className={styles.facts} aria-label={t(ui.hero.facts)}>
          {heroFacts.map((fact) => {
            const content = (
              <>
                <strong>{fact.value}</strong> <span>{t(fact.label)}</span>
              </>
            );
            return <li key={fact.label.en}>{fact.href ? <a href={fact.href}>{content}</a> : content}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
