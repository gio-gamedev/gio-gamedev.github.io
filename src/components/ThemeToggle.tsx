import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Icon } from './Icon';
import styles from './ThemeToggle.module.css';

/**
 * index.html sets data-theme before first paint (saved choice, else the system setting) and also
 * answers the clicks on this button.
 * Both icons are rendered and CSS shows the right one, so prerendered HTML and hydration match.
 */
export function ThemeToggle() {
  const { t } = useLang();

  return (
    <button type="button" className={styles.toggle} data-theme-toggle aria-label={t(ui.a11y.theme)}>
      <span className={styles.toLight}>
        <Icon name="sun" size={18} />
      </span>
      <span className={styles.toDark}>
        <Icon name="moon" size={18} />
      </span>
    </button>
  );
}
