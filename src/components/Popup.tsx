import { useState, type ReactNode } from 'react';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import { Icon } from './Icon';
import { Lightbox } from './Lightbox';

type Props = {
  /** Text of the button. */
  label: string;
  /** Heading of the dialog. */
  title: string;
  /** Read after the label by screen readers, when several buttons say the same thing. */
  about?: string;
  /** 'link' sits inside a card; 'tile' is a full-width box, for lists of things to open. */
  look?: 'link' | 'tile';
  children: ReactNode;
};

/**
 * A button that opens the details of something in a dialog, so the page itself stays short. The
 * details are always in the HTML (the dialog is only closed), so screening tools and AI readers get
 * the whole text without a click, and printing the page shows it too (see global.css).
 */
export function Popup({ label, title, about, look = 'link', children }: Props) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={`popup-${look}`} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {label}
        {about && <span className="sr-only">: {about}</span>}
        {look === 'tile' && <Icon name="arrowRight" size={16} />}
      </button>
      <Lightbox open={open} variant="text" title={title} closeLabel={t(ui.labels.close)} onClose={() => setOpen(false)}>
        {children}
      </Lightbox>
    </>
  );
}
