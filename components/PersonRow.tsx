export default function PersonRow({ nome, detalhe, children }: { nome: string; detalhe?: string; children?: React.ReactNode }) {
  return (
    <div className="row">
      <div className="avatar" aria-hidden>{nome[0]}</div>
      <div className="grow"><b>{nome}</b>{detalhe && <><br /><small>{detalhe}</small></>}</div>
      {children}
    </div>
  );
}
