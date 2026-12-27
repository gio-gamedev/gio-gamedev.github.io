import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';
import styles from './Lightbox.module.css';

type Props = {
  open: boolean;
  title: string;
  closeLabel: string;
  onClose: () => void;
  /** 'image' centres the picture and never scrolls; 'text' reads left to right and scrolls. */
  variant?: 'image' | 'text';
  children: ReactNode;
};

/**
 * Native modal dialog: keeps focus inside, closes with Escape, the close button or a click on the
 * backdrop, and hands focus back to the element that opened it.
 */
export function Lightbox({ open, title, closeLabel, onClose, variant = 'image', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  // One dialog per section, so each title needs its own id.
  const titleId = useId();

  // Runs after every render (not only when `open` flips): reopening right after Escape keeps `open`
  // true while the dialog itself is already closed.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    }
    if (!open && dialog.open) dialog.close();
  });

  // Clicking the backdrop is an extra: Escape and the close button do the same from the keyboard.
  // oxlint-disable jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex
  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      data-variant={variant}
      aria-labelledby={titleId}
      onClose={() => {
        // The close event is queued: ignore a late one that arrives after the dialog was reopened.
        if (ref.current?.open) return;
        onClose();
        opener.current?.focus();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.inner}>
        <div className={styles.head}>
          <p id={titleId} className={styles.title}>
            {title}
          </p>
          <button type="button" className={styles.close} onClick={onClose}>
            <Icon name="close" size={20} />
            <span className="sr-only">{closeLabel}</span>
          </button>
        </div>
        {/* A long text scrolls inside the dialog, so the arrow keys need to reach it. */}
        <div className={styles.body} tabIndex={variant === 'text' ? 0 : undefined}>
          {children}
        </div>
      </div>
    </dialog>
  );
}
