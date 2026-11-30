"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { podeCadastrar } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { tipoHint, tipoLabel, type Papel, type Tipo } from "@/lib/types";
import Field from "./Field";
import Screen from "./Screen";
import Section from "./Section";
import Segmented from "./Segmented";
import Switch from "./Switch";

export default function PersonForm({ tipo }: { tipo: Tipo }) {
  const { state, addPessoa } = useStore();
  const router = useRouter();
  const [f, setF] = useState({ nome: "", nascimento: "", whatsapp: "", email: "", senha: "" });
  const [acesso, setAcesso] = useState(tipo !== "aluno");
  const [turmaId, setTurmaId] = useState("");
  const [papel, setPapel] = useState<Papel>("Titular");
  const [erro, setErro] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const comTurma = tipo === "professor" || tipo === "aluno";
  const voltar = `/pessoas/${tipo}`;

  function salvar(e: React.FormEvent) {
    e.preventDefault();
    const email = f.email.trim();
    if (!f.nome.trim()) return setErro("Informe o nome completo.");
    if (acesso && !/^\S+@\S+\.\S+$/.test(email)) return setErro("Informe um e-mail válido para o acesso.");
    if (acesso && f.senha.length < 6) return setErro("A senha temporária precisa de 6 caracteres ou mais.");
    if (email && state.pessoas.some((p) => p.email?.toLowerCase() === email.toLowerCase())) return setErro("Já existe alguém com esse e-mail.");
    addPessoa(
      { nome: f.nome.trim(), tipo, nascimento: f.nascimento || undefined, whatsapp: f.whatsapp || undefined, email: email || undefined, senha: acesso ? f.senha : undefined },
      turmaId ? { turmaId, papel: tipo === "professor" ? papel : undefined } : undefined,
    );
    router.push(voltar);
  }

  return (
    <Screen title={`Novo cadastro`} subtitle={tipoLabel[tipo]} backHref={voltar} allow={(u) => podeCadastrar(u, tipo)}>
      <form className="form" onSubmit={salvar}>
        <p className="hint">{tipoHint[tipo]}</p>
        <Section title="Dados pessoais">
          <div className="form" style={{ marginTop: 12 }}>
            <Field label="Nome completo"><input className="input" value={f.nome} onChange={set("nome")} /></Field>
            <Field label="Data de nascimento"><input className="input" type="date" value={f.nascimento} onChange={set("nascimento")} /></Field>
            <Field label="WhatsApp"><input className="input" type="tel" placeholder="(75) 99999-1234" value={f.whatsapp} onChange={set("whatsapp")} /></Field>
            <Field label="E-mail"><input className="input" type="email" value={f.email} onChange={set("email")} /></Field>
          </div>
        </Section>

        <Section title="Acesso ao app">
          <Switch titulo="Criar acesso" detalhe="A pessoa entra com e-mail e senha." checked={acesso} onChange={setAcesso} />
          {acesso && (
            <div className="form">
              <Field label="Senha temporária"><input className="input" value={f.senha} onChange={set("senha")} placeholder="Mínimo 6 caracteres" /></Field>
              <button type="button" className="pill-btn" style={{ marginTop: 0 }} onClick={() => setF({ ...f, senha: Math.random().toString(36).slice(2, 10) })}>Gerar senha aleatória</button>
              <p className="hint">Anote ou compartilhe a senha agora: ela não será exibida de novo.</p>
            </div>
          )}
        </Section>

        {comTurma && (
          <Section title="Turma" hint={tipo === "professor" ? "Opcional. Defina se ele é o titular ou o suplente." : "Opcional. Você pode matricular depois."}>
            <div className="form" style={{ marginTop: 12 }}>
              <Field label="Turma">
                <select className="input" value={turmaId} onChange={(e) => setTurmaId(e.target.value)}>
                  <option value="">Sem turma por enquanto</option>
                  {state.turmas.filter((t) => t.ativa).map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
                </select>
              </Field>
              {tipo === "professor" && turmaId && (
                <Field label="Função na turma" group>
                  <Segmented label="Função na turma" options={["Titular", "Suplente"] as const} value={papel} onChange={setPapel} />
                </Field>
              )}
            </div>
          </Section>
        )}

        {erro && <p className="err" role="alert">{erro}</p>}
        <div className="btns"><Link href={voltar} className="pill-btn">Cancelar</Link><button className="primary">Cadastrar</button></div>
        
      </form>
    </Screen>
  );
}
