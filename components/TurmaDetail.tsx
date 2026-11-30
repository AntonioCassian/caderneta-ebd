"use client";
import { podeGerirTurma, veTurma } from "@/lib/auth";
import { domingos, resumoPresenca, trimestreAtual } from "@/lib/aulas";
import { useStore } from "@/lib/store";
import AulaList from "./AulaList";
import PersonAdder from "./PersonAdder";
import PersonRow from "./PersonRow";
import Screen from "./Screen";
import Section from "./Section";
import StatTile from "./StatTile";
import Link from "next/link";

export default function TurmaDetail({ id }: { id: string }) {
  const { state, user, vincular, desvincular } = useStore();
  const turma = state.turmas.find((t) => t.id === id);
  if (!turma || (user && !veTurma(user, turma))) return <Screen title="Turma" backHref="/"><p className="empty">Turma não encontrada.</p></Screen>;

  const gestor = !!user && podeGerirTurma(user);
  const resumo = resumoPresenca(state.chamadas, turma, domingos(trimestreAtual()));
  const pessoa = (pid: string) => state.pessoas.find((p) => p.id === pid);
  const remover = (pid: string, nome: string) => gestor && (
    <button className="x-btn" aria-label={`Remover ${nome}`} onClick={() => desvincular(turma.id, pid)}>✕</button>
  );

  return (
    <Screen title={turma.nome} subtitle={turma.categoria} backHref="/">
      <section className="hero">
        <span className={`badge ${turma.ativa ? "" : "off"}`}>{turma.ativa ? "Ativa" : "Inativa"}</span>
        <h2 style={{ marginTop: 8 }}>{turma.nome}</h2>
        <div className="stats">
          <StatTile valor={turma.alunoIds.length} rotulo="alunos" />
          <StatTile valor={resumo.aulas} rotulo="aulas com chamada" />
          <StatTile valor={`${resumo.pct}%`} rotulo="presença" />
        </div>
      </section>

      <Section title="Dados da turma">
        <div className="kv"><span>Categoria</span><b>{turma.categoria}</b></div>
        <div className="kv"><span>Tipo</span><b>{turma.modalidade}</b></div>
        <div className="kv"><span>Local</span><b>{turma.local || "—"}</b></div>
      </Section>

      <Section title="Professores" hint="Lançam a presença da turma.">
        {turma.professores.length === 0 && <p className="empty">Nenhum professor cadastrado.</p>}
        {turma.professores.map((p) => { const x = pessoa(p.pessoaId); return x && <PersonRow key={p.pessoaId} nome={x.nome} detalhe={p.papel}>{remover(x.id, x.nome)}</PersonRow>; })}
        {gestor && (
          <>
            <PersonAdder tipo="professor" excluir={turma.professores.map((p) => p.pessoaId)} onAdd={(i) => vincular(turma.id, i.pessoaId!, i.papel)} />
            <Link href="/pessoas/professor/novo" className="ghost" style={{ display: "block", textAlign: "center" }}>Cadastrar novo professor</Link>
          </>
        )}
      </Section>

      <Section title="Alunos" hint={`${turma.alunoIds.length} matriculados`}>
        {turma.alunoIds.length === 0 && <p className="empty">Nenhum aluno matriculado nesta turma.</p>}
        {turma.alunoIds.map((aid) => { const x = pessoa(aid); return x && <PersonRow key={aid} nome={x.nome}>{remover(x.id, x.nome)}</PersonRow>; })}
        {gestor && (
          <>
            <PersonAdder tipo="aluno" excluir={turma.alunoIds} onAdd={(i) => vincular(turma.id, i.pessoaId!)} />
            <Link href="/pessoas/aluno/novo" className="ghost" style={{ display: "block", textAlign: "center" }}>Cadastrar novo aluno</Link>
          </>
        )}
      </Section>

      <Section title="Aulas do trimestre" hint="Todo domingo. Toque numa aula para fazer a chamada.">
        <AulaList turma={turma} />
      </Section>
    </Screen>
  );
}
