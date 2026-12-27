import { monthYear, present } from '../content/dates';
import { experience, type Job } from '../content/profile';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Abbr } from './Abbr';
import { Popup } from './Popup';
import { Rich } from './Rich';
import { Section } from './Section';
import styles from './Experience.module.css';

function Period({ job }: { job: Job }) {
  const { lang, t } = useLang();
  return (
    <>
      <time dateTime={job.start}>{monthYear(job.start, lang)}</time>
      {' – '}
      {job.end ? <time dateTime={job.end}>{monthYear(job.end, lang)}</time> : t(present)}
    </>
  );
}

/** "2014–2021" for a group of past jobs. */
const yearRange = (jobs: Job[]) => {
  const years = jobs
    .flatMap((job) => [job.start, job.end ?? job.start])
    .map((iso) => iso.slice(0, 4))
    .toSorted();
  return `${years[0]}–${years[years.length - 1]}`;
};

/**
 * One card per Game QA role and one for the technology roles before it, the current role first and full width:
 * dates, role, company and a few short lines. The full list of responsibilities of each one opens in a dialog.
 */
export function Experience() {
  const { t } = useLang();

  return (
    <Section id="experience" title={t(ui.sections.experience)}>
      <ol className={styles.cards}>
        {experience
          .filter((group) => !group.compact)
          .flatMap((group) => group.jobs)
          .map((job) => (
            <li key={`${job.company}-${job.start}`} className={`box ${styles.card}`}>
              <div>
                <p className={styles.period}>
                  <Period job={job} />
                </p>
                <h3 className={styles.role}>
                  {t(job.role)} <span className={styles.company}>{job.company}</span>
                </h3>
              </div>
              {job.highlights && (
                <ul className={styles.highlights}>
                  {t(job.highlights).map((item) => (
                    <li key={item}>
                      <Abbr text={item} />
                    </li>
                  ))}
                </ul>
              )}
              <div className={styles.open}>
                <Popup label={t(ui.experience.details)} about={job.company} title={`${t(job.role)}, ${job.company}`}>
                  <ul className={styles.bullets}>
                    {t(job.bullets).map((b) => (
                      <li key={b}>
                        <Rich text={b} />
                      </li>
                    ))}
                  </ul>
                  {/* Platforms only: the tools of these roles are listed once, in the skills. */}
                  {job.platforms && (
                    <p className={styles.meta}>
                      <strong>{t(ui.labels.platforms)}</strong> {job.platforms}
                    </p>
                  )}
                </Popup>
              </div>
            </li>
          ))}

        {experience
          .filter((group) => group.compact)
          .map((group) => (
            <li key={group.title.en} className={`box ${styles.card}`}>
              <div>
                <p className={styles.period}>{yearRange(group.jobs)}</p>
                <h3 className={styles.role}>
                  {t(group.title)}{' '}
                  <span className={styles.company}>{[...new Set(group.jobs.map((job) => job.company))].join(', ')}</span>
                </h3>
              </div>
              {group.highlights && (
                <ul className={styles.highlights}>
                  {t(group.highlights).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <div className={styles.open}>
                <Popup label={t(ui.experience.details)} about={t(group.title)} title={t(group.title)}>
                  <ol className={styles.past}>
                    {group.jobs.map((job) => (
                      <li key={`${job.company}-${job.start}`}>
                        <p className={styles.period}>
                          <Period job={job} />
                        </p>
                        <h3 className={styles.pastRole}>
                          {t(job.role)} <span className={styles.company}>{job.company}</span>
                        </h3>
                        <p className={styles.pastText}>{t(job.bullets).join('; ').replace(/\*\*/g, '')}</p>
                        {job.tools && <p className={styles.pastText}>{job.tools}</p>}
                      </li>
                    ))}
                  </ol>
                </Popup>
              </div>
            </li>
          ))}
      </ol>
    </Section>
  );
}
