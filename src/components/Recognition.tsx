import { useCallback, useEffect, useState } from 'react';
import { recognition, testimonial, type Photo } from '../content/profile';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Icon } from './Icon';
import { Lightbox } from './Lightbox';
import { Popup } from './Popup';
import { Section } from './Section';
import styles from './Recognition.module.css';

const photoUrl = (file: string, width: number) => `${import.meta.env.BASE_URL}testathon/${file}-${width}.webp`;
const photoSrcSet = (photo: Photo) => photo.widths.map((w) => `${photoUrl(photo.file, w)} ${w}w`).join(', ');

/**
 * The team award and the LinkedIn recommendation, side by side. The photos of the event, the team
 * and the video open in one dialog, and the whole recommendation in another. The team award credits
 * every member, the photos name nobody, and the recommendation is quoted exactly in its original
 * Portuguese on both versions of the site.
 */
export function Recognition() {
  const { lang, t } = useLang();
  const photos = recognition.photos;
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(false);
  const current = photos[shown];

  const step = useCallback((delta: number) => setShown((i) => (i + delta + photos.length) % photos.length), [photos.length]);

  // Arrow keys walk the gallery while the dialog is open, as in any photo viewer.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, step]);

  return (
    <Section id="recognition" title={t(ui.sections.recognition)}>
      <div className={styles.grid}>
        <div className={`box ${styles.prize}`}>
          <button type="button" className={styles.photo} onClick={() => setOpen(true)} aria-haspopup="dialog">
            <img
              src={photoUrl(photos[0].file, photos[0].widths[0])}
              srcSet={photoSrcSet(photos[0])}
              sizes="(max-width: 700px) calc(100vw - 40px), 480px"
              alt={t(photos[0].alt)}
              width={photos[0].width}
              height={photos[0].height}
              loading="lazy"
              decoding="async"
            />
            <span className="sr-only"> — {t(ui.labels.enlarge)}</span>
          </button>

          <article className={styles.award} aria-labelledby="award-title">
            <p className={styles.result}>
              <Icon name="trophy" size={18} />
              {t(recognition.badge)}
            </p>
            <h3 id="award-title" className={styles.event}>
              {recognition.event} {recognition.year}
            </h3>
            <p className={styles.note}>{t(recognition.short)}</p>
            <button type="button" className="popup-link" onClick={() => setOpen(true)} aria-haspopup="dialog">
              {t(ui.recognition.open)}
            </button>
          </article>
        </div>

        {/* A recommendation is not part of the award: its own column, with one sentence of it. */}
        <figure className={`box ${styles.quote}`}>
          <figcaption>
            <span className={styles.result}>{t(ui.recognition.testimonial)}</span>
            <span className={styles.author}>{testimonial.author}</span>
            <span className={styles.role}>{t(testimonial.role)}</span>
          </figcaption>
          <p className={styles.excerpt} lang={lang === 'pt' ? 'pt-BR' : undefined}>
            “{t(testimonial.excerpt)}”
          </p>
          {lang === 'en' && <p className={styles.original}>{t(ui.recognition.excerpt)}</p>}
          <Popup label={t(ui.recognition.full)} title={`${t(ui.recognition.testimonial)}, ${testimonial.author}`}>
            <div className={styles.full}>
              {lang === 'en' && <p className={styles.original}>{t(ui.recognition.original)}</p>}
              <blockquote lang="pt-BR">
                <p>{testimonial.quote}</p>
              </blockquote>
              {lang === 'en' && (
                <>
                  <p className={styles.original}>{t(ui.recognition.translation)}</p>
                  <p>{testimonial.translation}</p>
                </>
              )}
              <p className={styles.original}>{t(testimonial.context)}</p>
            </div>
          </Popup>
        </figure>
      </div>

      <Lightbox
        open={open}
        title={`${recognition.event} ${recognition.year}`}
        closeLabel={t(ui.labels.close)}
        onClose={() => setOpen(false)}
      >
        <div className={styles.viewer}>
          <button type="button" className={styles.step} onClick={() => step(-1)} aria-label={t(ui.recognition.previous)}>
            <Icon name="chevron" size={20} />
          </button>
          <img
            src={photoUrl(current.file, current.widths[current.widths.length - 1])}
            srcSet={photoSrcSet(current)}
            sizes="92vw"
            loading="lazy"
            alt={t(current.alt)}
            width={current.width}
            height={current.height}
          />
          <button
            type="button"
            className={`${styles.step} ${styles.stepNext}`}
            onClick={() => step(1)}
            aria-label={t(ui.recognition.next)}
          >
            <Icon name="chevron" size={20} />
          </button>
        </div>
        <div className={styles.about}>
          <p className={styles.caption} aria-live="polite">
            {t(current.caption)}
            <span className={styles.counter}>{t(ui.recognition.photoOf)(shown + 1, photos.length)}</span>
          </p>
          <div className={styles.credits}>
            <strong>{t(ui.recognition.team)}</strong>
            <ul className={styles.team}>
              {recognition.team.map((member) => (
                <li key={member.name} title={member.name}>
                  {member.name.split(' ')[0]}
                </li>
              ))}
            </ul>
          </div>
          <a className={styles.video} href={recognition.video} target="_blank" rel="noopener noreferrer">
            <Icon name="play" size={16} />
            {t(ui.recognition.video)}
            <span className="sr-only"> {t(ui.a11y.newTab)}</span>
          </a>
        </div>
      </Lightbox>
    </Section>
  );
}
