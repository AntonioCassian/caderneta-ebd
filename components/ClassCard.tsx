import Link from "next/link";
import type { Turma } from "@/lib/types";

export default function ClassCard({ turma }: { turma: Turma }) {
  return (
    <Link href={`/turmas/${turma.id}`} className="card" style={{ display: "block" }}>
      <div className="row" style={{ padding: 0 }}>
        <div className="avatar" aria-hidden>{turma.nome[0]}</div>
        <div className="grow">
          <h2>{turma.nome}</h2>
          <small className="hint">{turma.alunoIds.length} alunos · {turma.modalidade}</small>
        </div>
        <span className={`badge ${turma.ativa ? "" : "off"}`}>{turma.ativa ? "Ativa" : "Inativa"}</span>
      </div>
    </Link>
  );
}
