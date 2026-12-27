import styles from './FilterChips.module.css';

type Option<T> = { value: T; label: string };

/** One choice among a few, as buttons in a row; used by the catalog. */
export function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className={styles.filters}>
      <legend className="sr-only">{label}</legend>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}>
          {option.label}
        </button>
      ))}
    </fieldset>
  );
}
