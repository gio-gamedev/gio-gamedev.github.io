import { useState } from 'react';
import { coverOf, coverSrcSet, coverUrl, projectSlug, type Project } from '../content/projects';
import { Icon } from './Icon';
import styles from './Cover.module.css';

type Props = { project: Project; sizes: string };

/** Where to keep the crop when the middle of the art would cut its title or character. */
const focus: Record<string, string> = {
  'barcelona-football-freestyle': 'top',
  'benfica-football-merge': 'bottom',
  'double-bounce': '50% 10%',
  'hang-the-kings': 'right',
  'knight-swap': 'right',
  'knights-retreat': 'right',
  kukulcan: 'top',
  'logic-pic': '50% 62%',
  'psg-football-freestyle': '50% 15%',
  'super-mombo-quest': 'right',
  'tetragon-2': '50% 30%',
  'tinker-racers': 'left',
};

/** Art with a frame drawn into the file: enlarged a little so the frame falls outside. */
const zoom: Record<string, number> = { 'caixa-universe': 1.12 };

/**
 * Cover art for cards and catalog tiles. Every cover fills the same 16:9 frame, whatever the shape of
 * the original file. Without a confirmed image (or if the file fails) a neutral placeholder shows no
 * text: the title is the heading right below. Images are decorative (alt="").
 */
export function Cover({ project, sizes }: Props) {
  const [failed, setFailed] = useState(false);
  const art = coverOf(project);
  const slug = projectSlug(project);

  if (!art || failed) {
    return (
      <span className={styles.placeholder} aria-hidden="true">
        <Icon name="image" size={26} />
      </span>
    );
  }

  return (
    <img
      className={styles.cover}
      style={{ objectPosition: focus[slug], scale: zoom[slug] }}
      src={coverUrl(slug, art.widths[0])}
      srcSet={coverSrcSet(slug, art)}
      sizes={sizes}
      alt=""
      width={art.width}
      height={art.height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
