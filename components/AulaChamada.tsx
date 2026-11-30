"use client";
import { useState } from "react";
import { podeChamada, podeOferta } from "@/lib/auth";
import { dataLonga, domingos, ehDomingo, trimestreDe } from "@/lib/aulas";
import { useStore } from "@/lib/store";
import type { Pessoa } from "@/lib/types";
import AttendanceList from "./AttendanceList";
import OfferDialog from "./OfferDialog";
import Screen from "./Screen";
import StatTile from "./StatTile";

export default function AulaChamada({ turmaId, data }: { turmaId: string; data: string }) {
  const { state, user, setMarca, marcarTodos, setOferta } = useStore();
  const [dialog, setDialog] = useState(false);
  const turma = state.turmas.find((t) => t.id === turmaId);
  const voltar = `/turmas/${turmaId}`;

  if (!turma || !ehDomingo(data)) return <Screen title="Aula" backHref={voltar}><p className="empty">Aula não encontrada.</p></Screen>;

  const chave = `${turmaId}:${data}`;
  const marcas = state.chamadas[chave] ?? {};
  const achar = (ids: string[]) => ids.map((i) => state.pessoas.find((p) => p.id === i)).filter(Boolean) as Pessoa[];
  const profs = achar(turma.professores.map((p) => p.pessoaId));
  const alunos = achar(turma.alunoIds);
  const todos = [...profs, ...alunos];
  const presentes = todos.filter((p) => marcas[p.id] === "presente").length;
  const ausentes = todos.filter((p) => marcas[p.id] === "ausente").length;
  const licao = domingos(trimestreDe(data)).indexOf(data) + 1;
  const pct = todos.length ? Math.round((presentes / todos.length) * 100) : 0;
  const oferta = state.ofertas[chave]?.valor ?? 0;
  const marcar = (id: string, m: "presente" | "ausente") => setMarca(chave, id, m);

  return (
    <Screen title={`Lição ${licao}`} subtitle={`${turma.nome} · ${dataLonga(data)}`} backHref={voltar} allow={(u) => podeChamada(u, turma)}>
      <section className="hero">
        <p style={{ opacity: .75 }}>Presença na aula</p>
        <h2>{pct}%</h2>
        <div className="stats">
          <StatTile valor={`${presentes}/${todos.length}`} rotulo="presentes" />
          <StatTile valor={ausentes} rotulo="ausentes" />
          <StatTile valor={todos.length - presentes - ausentes} rotulo="pendentes" />
        </div>
      </section>
      <button className="pill-btn" style={{ marginTop: 0 }} onClick={() => marcarTodos(chave, todos.map((p) => p.id), "presente")}>Marcar todos como presentes</button>
      <AttendanceList titulo="Professores" pessoas={profs} marcas={marcas} onMarca={marcar} />
      <AttendanceList titulo="Alunos" pessoas={alunos} marcas={marcas} onMarca={marcar} />
      {user && podeOferta(user) && (
        <section className="card">
          <div className="kv"><span>Oferta da aula</span><b>{oferta.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</b></div>
          <button className="pill-btn" onClick={() => setDialog(true)}>Lançar oferta</button>
        </section>
      )}
      <p className="hint" style={{ textAlign: "center" }}>As marcações são salvas na hora.</p>
      {dialog && <OfferDialog onSave={(valor, nota) => setOferta(chave, { valor, nota })} onClose={() => setDialog(false)} />}
    </Screen>
  );
}
