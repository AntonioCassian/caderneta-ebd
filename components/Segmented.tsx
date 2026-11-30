type Props<T extends string> = { options: readonly T[]; value: T; onChange: (v: T) => void; label: string };

export default function Segmented<T extends string>({ options, value, onChange, label }: Props<T>) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button type="button" key={o} className="chip" aria-pressed={value === o} onClick={() => onChange(o)}>{o}</button>
      ))}
    </div>
  );
}
