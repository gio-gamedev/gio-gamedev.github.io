import { Fragment } from 'react';
import { gaming } from '../content/player';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import styles from './Gaming.module.css';
import { Section } from './Section';

/** Three short lines about what he plays: it answers a common ask of the job ads and stays out of the way. */
export function Gaming() {
  const { t } = useLang();
  return (
    <Section id="gaming" title={t(ui.sections.gaming)}>
      <dl className={`box ${styles.list}`}>
        {gaming.map((item) => (
          <div key={item.title.en}>
            <dt>{t(item.title)}</dt>
            <dd>
              {t(item.items).map((name, i, all) => (
                <Fragment key={name}>
                  <span>{name + (i < all.length - 1 ? ',' : '')}</span>{' '}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
