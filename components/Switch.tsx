type Props = { titulo: string; detalhe?: string; checked: boolean; onChange: (v: boolean) => void };

export default function Switch({ titulo, detalhe, checked, onChange }: Props) {
  return (
    <label className="row">
      <span className="grow"><b>{titulo}</b>{detalhe && <><br /><small>{detalhe}</small></>}</span>
      <input type="checkbox" role="switch" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}
