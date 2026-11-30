"use client";
import { useMemo, useState } from "react";
import type { Turma } from "@/lib/types";
import ClassCard from "./ClassCard";

type Status = "todas" | "ativas" | "inativas";

export default function ClassList({ turmas }: { turmas: Turma[] }) {
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState<Status>("todas");

  const filtradas = useMemo(() => turmas
    .filter((t) => status === "todas" || t.ativa === (status === "ativas"))
    .filter((t) => t.nome.toLowerCase().includes(busca.toLowerCase()))
    .sort((a, b) => a.nome.localeCompare(b.nome)), [turmas, busca, status]);

  return (
    <>
      <input className="input" placeholder="Buscar turma" value={busca} onChange={(e) => setBusca(e.target.value)} />
      <div className="chips">
        {(["todas", "ativas", "inativas"] as Status[]).map((s) => (
          <button key={s} className="chip" aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s[0].toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      {filtradas.length === 0 && <p className="empty">Nenhuma turma encontrada. Ajuste a busca ou o filtro.</p>}
      {filtradas.map((t) => <ClassCard key={t.id} turma={t} />)}
    </>
  );
}
