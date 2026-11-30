import type { Marca, Pessoa } from "@/lib/types";
import PersonRow from "./PersonRow";

type Props = { titulo: string; pessoas: Pessoa[]; marcas: Record<string, Marca>; onMarca: (id: string, m: Marca) => void };

export default function AttendanceList({ titulo, pessoas, marcas, onMarca }: Props) {
  return (
    <section className="card">
      <h2>{titulo}</h2>
      {pessoas.length === 0 && <p className="empty">Ninguém nesta lista.</p>}
      {pessoas.map((p) => (
        <PersonRow key={p.id} nome={p.nome} detalhe={marcas[p.id] ?? "Aguardando"}>
          <button className="ok-btn" aria-label={`${p.nome} presente`} aria-pressed={marcas[p.id] === "presente"} onClick={() => onMarca(p.id, "presente")}>✓</button>
          <button className="no-btn" aria-label={`${p.nome} ausente`} aria-pressed={marcas[p.id] === "ausente"} onClick={() => onMarca(p.id, "ausente")}>✕</button>
        </PersonRow>
      ))}
    </section>
  );
}
