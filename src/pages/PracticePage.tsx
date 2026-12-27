import { Popup } from '../components/Popup';
import { Section } from '../components/Section';
import { practiceAreas, practiceDrafts, type PracticeBlock } from '../content/practice';
import { ui } from '../content/ui';
import { useLang } from '../i18n/LanguageContext';
import styles from './PracticePage.module.css';

/**
 * How Giovanni tests, one row per subject: what it is, the tools, and the checklists, bugs and real
 * cases behind it, each one in its own dialog.
 */
export default function PracticePage() {
  const { t } = useLang();

  return (
    <Section id="practice" level={1} title={t(ui.practice.title)} subtitle={t(ui.practice.intro)}>
      <div className={styles.areas}>
        {practiceAreas.map((area) => (
          <article key={area.id} id={area.id} className={styles.area}>
            <h2>{t(area.title)}</h2>
            <div className={styles.summary}>
              <p>{t(area.summary)}</p>
              {area.tools && <p className={styles.tools}>{area.tools.join(', ')}</p>}
            </div>
            <div className={styles.open}>
              {area.blocks.map((block) => (
                <Popup key={block.title.en} look="tile" label={t(block.title)} title={t(block.title)}>
                  <Block block={block} />
                </Popup>
              ))}
            </div>
          </article>
        ))}
      </div>

      {practiceDrafts.map((draft) => (
        <p key={draft.id} className={styles.draft}>
          Rascunho, não publicado. {draft.title}. Falta: {draft.missing}.
        </p>
      ))}
    </Section>
  );
}

function Block({ block }: { block: PracticeBlock }) {
  const { t } = useLang();

  if (block.kind === 'list') {
    return (
      <ul className={styles.checks}>
        {t(block.items).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (block.kind === 'sheet') {
    return (
      <dl className={styles.sheet}>
        {block.rows.map((row) => {
          const lines = t(row.value);
          return (
            <div key={row.label.en}>
              <dt>{t(row.label)}</dt>
              <dd>
                {lines.length === 1 ? (
                  lines[0]
                ) : (
                  <ol>
                    {lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ol>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    );
  }

  const head = t(block.head);
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {block.rows.map((row) => {
          const [name, ...cells] = t(row);
          return (
            <tr key={name}>
              <th scope="row">
                {name}
              </th>
              {cells.map((cell, i) => (
                <td key={cell} data-label={head[i + 1]}>
                  {cell}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
