"use client";
import Link from "next/link";
import { useState } from "react";
import { podeCadastrar, veLista } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { tipoLabel, tipoPlural, type Papel, type Tipo } from "@/lib/types";
import PersonRow from "./PersonRow";
import Screen from "./Screen";
import Segmented from "./Segmented";

export default function PersonList({ tipo }: { tipo: Tipo }) {
  const { state, user } = useStore();
  const [busca, setBusca] = useState("");
  const [turma, setTurma] = useState("todas");
  const [papel, setPapel] = useState<"Todos" | Papel>("Todos");
  const comTurma = tipo === "professor" || tipo === "aluno";

  const turmasDe = (id: string) => state.turmas.filter((t) => (tipo === "professor" ? t.professores.some((p) => p.pessoaId === id) : t.alunoIds.includes(id)));
  const lista = state.pessoas
    .filter((p) => p.tipo === tipo)
    .filter((p) => !(user?.tipo === "professor") || state.turmas.some((t) => t.alunoIds.includes(p.id) && t.professores.some((x) => x.pessoaId === user.id)))
    .filter((p) => `${p.nome} ${p.email ?? ""}`.toLowerCase().includes(busca.toLowerCase()))
    .filter((p) => turma === "todas" || (turma === "sem" ? turmasDe(p.id).length === 0 : turmasDe(p.id).some((t) => t.id === turma)))
    .filter((p) => tipo !== "professor" || papel === "Todos" ||
      state.turmas.some((t) => (turma === "todas" || t.id === turma) && t.professores.some((x) => x.pessoaId === p.id && x.papel === papel)))
    .sort((a, b) => a.nome.localeCompare(b.nome));

  const detalhe = (id: string, email?: string) => {
    if (!comTurma) return email ?? tipoLabel[tipo];
    const ts = turmasDe(id);
    if (!ts.length) return "Sem turma";
    return ts.map((t) => (tipo === "professor" ? `${t.nome} (${t.professores.find((x) => x.pessoaId === id)?.papel})` : t.nome)).join(", ");
  };

  return (
    <Screen title={tipoPlural[tipo]} subtitle={`${lista.length} encontrados`} backHref="/" allow={(u) => veLista(u, tipo)}>
      {user && podeCadastrar(user, tipo) && <Link href={`/pessoas/${tipo}/novo`} className="primary" style={{ textAlign: "center" }}>Novo cadastro</Link>}
      <div className="filters">
        <input className="input" placeholder="Buscar por nome ou e-mail" value={busca} onChange={(e) => setBusca(e.target.value)} />
        {comTurma && (
          <select className="input" aria-label="Filtrar por turma" value={turma} onChange={(e) => setTurma(e.target.value)}>
            <option value="todas">Todas as turmas</option>
            <option value="sem">Sem turma</option>
            {state.turmas.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
          </select>
        )}
        {tipo === "professor" && <Segmented label="Função na turma" options={["Todos", "Titular", "Suplente"] as const} value={papel} onChange={setPapel} />}
      </div>
      <section className="card">
        {lista.length === 0 && <p className="empty">Ninguém encontrado. Ajuste os filtros ou faça um novo cadastro.</p>}
        {lista.map((p) => <PersonRow key={p.id} nome={p.nome} detalhe={detalhe(p.id, p.email)} />)}
      </section>
    </Screen>
  );
}
