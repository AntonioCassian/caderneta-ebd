export default function StatTile({ valor, rotulo }: { valor: string | number; rotulo: string }) {
  return <div className="stat"><b>{valor}</b><span>{rotulo}</span></div>;
}
