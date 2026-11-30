"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { podeGerirTurma } from "@/lib/auth";
import { useStore } from "@/lib/store";
import Field from "./Field";
import PersonAdder, { type Item } from "./PersonAdder";
import PersonRow from "./PersonRow";
import Screen from "./Screen";
import Section from "./Section";
import Segmented from "./Segmented";

const categorias = ["Adolescentes", "Jovens", "Adultos", "Casais"] as const;
const modalidades = ["Presencial", "Online"] as const;

export default function TurmaForm() {
  const { state, addPessoa, addTurma } = useStore();
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [local, setLocal] = useState("");
  const [categoria, setCategoria] = useState<(typeof categorias)[number]>("Jovens");
  const [modalidade, setModalidade] = useState<(typeof modalidades)[number]>("Presencial");
  const [profs, setProfs] = useState<Item[]>([]);
  const [alunos, setAlunos] = useState<Item[]>([]);
  const [erro, setErro] = useState("");

  const nomeDe = (i: Item) => i.novo?.nome ?? state.pessoas.find((p) => p.id === i.pessoaId)?.nome ?? "";
  const ids = (l: Item[]) => l.map((i) => i.pessoaId).filter(Boolean) as string[];

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim()) return setErro("Dê um nome para a turma.");
    const criar = (i: Item, tipo: "professor" | "aluno") =>
      i.pessoaId ?? addPessoa({ nome: i.novo!.nome.trim(), tipo, whatsapp: i.novo!.whatsapp || undefined, email: i.novo!.email.trim() || undefined, senha: i.novo!.senha || undefined });
    const id = addTurma(
      { nome: nome.trim(), categoria, modalidade, local: local.trim(), ativa: true },
      profs.map((i) => ({ pessoaId: criar(i, "professor"), papel: i.papel ?? "Titular" })),
      alunos.map((i) => criar(i, "aluno")),
    );
    router.push(`/turmas/${id}`);
  }

  const lista = (itens: Item[], set: (l: Item[]) => void) =>
    itens.map((i, idx) => (
      <PersonRow key={idx} nome={nomeDe(i)} detalhe={[i.papel, i.novo && "novo cadastro"].filter(Boolean).join(" · ") || undefined}>
        <button type="button" className="x-btn" aria-label={`Remover ${nomeDe(i)}`} onClick={() => set(itens.filter((_, k) => k !== idx))}>✕</button>
      </PersonRow>
    ));

  return (
    <Screen title="Nova turma" backHref="/" allow={podeGerirTurma}>
      <form className="form" onSubmit={salvar}>
        <Section title="Dados da turma">
          <div className="form" style={{ marginTop: 12 }}>
            <Field label="Nome"><input className="input" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Jovens" /></Field>
            <Field label="Categoria" group><Segmented label="Categoria" options={categorias} value={categoria} onChange={setCategoria} /></Field>
            <Field label="Tipo" group><Segmented label="Tipo" options={modalidades} value={modalidade} onChange={setModalidade} /></Field>
            <Field label="Local (opcional)"><input className="input" value={local} onChange={(e) => setLocal(e.target.value)} /></Field>
          </div>
        </Section>

        <Section title="Professores" hint="Marque quem é o titular e quem é o suplente.">
          {profs.length === 0 && <p className="empty">Nenhum professor adicionado.</p>}
          {lista(profs, setProfs)}
          <PersonAdder tipo="professor" allowNew excluir={ids(profs)} onAdd={(i) => setProfs([...profs, i])} />
        </Section>

        <Section title="Alunos">
          {alunos.length === 0 && <p className="empty">Nenhum aluno matriculado.</p>}
          {lista(alunos, setAlunos)}
          <PersonAdder tipo="aluno" allowNew excluir={ids(alunos)} onAdd={(i) => setAlunos([...alunos, i])} />
        </Section>

        {erro && <p className="err" role="alert">{erro}</p>}
        <div className="btns"><Link href="/" className="pill-btn">Cancelar</Link><button className="primary">Criar turma</button></div>
      </form>
    </Screen>
  );
}
