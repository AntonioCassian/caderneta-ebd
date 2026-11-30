"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import type { Papel } from "@/lib/types";
import Field from "./Field";
import Segmented from "./Segmented";

export type Item = { pessoaId?: string; papel?: Papel; novo?: { nome: string; email: string; senha: string; whatsapp: string } };
type Props = { tipo: "professor" | "aluno"; excluir: string[]; allowNew?: boolean; onAdd: (i: Item) => void };
const vazio = { nome: "", email: "", senha: "", whatsapp: "" };

export default function PersonAdder({ tipo, excluir, allowNew, onAdd }: Props) {
  const { state } = useStore();
  const [escolhido, setEscolhido] = useState("");
  const [papel, setPapel] = useState<Papel>("Titular");
  const [novo, setNovo] = useState(false);
  const [f, setF] = useState(vazio);
  const [erro, setErro] = useState("");
  const opcoes = state.pessoas.filter((p) => p.tipo === tipo && !excluir.includes(p.id));
  const papelItem = tipo === "professor" ? papel : undefined;
  const set = (k: keyof typeof vazio) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  function addNovo() {
    if (!f.nome.trim()) return setErro("Informe o nome.");
    if (f.email && state.pessoas.some((p) => p.email?.toLowerCase() === f.email.toLowerCase())) return setErro("Já existe alguém com esse e-mail.");
    if (f.email && f.senha.length < 6) return setErro("Para criar acesso, a senha precisa de 6 caracteres ou mais. Ou deixe o e-mail em branco.");
    onAdd({ novo: f, papel: papelItem });
    setF(vazio); setErro("");
  }

  return (
    <div className="adder">
      {tipo === "professor" && (
        <Field label="Função na turma" group>
          <Segmented label="Função na turma" options={["Titular", "Suplente"] as const} value={papel} onChange={setPapel} />
        </Field>
      )}
      {!novo ? (
        <>
          <Field label={tipo === "professor" ? "Professor já cadastrado" : "Aluno já cadastrado"}>
            <select className="input" value={escolhido} onChange={(e) => setEscolhido(e.target.value)}>
              <option value="">{opcoes.length ? "Selecione" : "Ninguém disponível"}</option>
              {opcoes.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
            </select>
          </Field>
          <button type="button" className="pill-btn" disabled={!escolhido} onClick={() => { onAdd({ pessoaId: escolhido, papel: papelItem }); setEscolhido(""); }}>
            {tipo === "professor" ? "Adicionar professor" : "Matricular aluno"}
          </button>
        </>
      ) : (
        <>
          <Field label="Nome completo"><input className="input" value={f.nome} onChange={set("nome")} /></Field>
          <Field label="WhatsApp (opcional)"><input className="input" type="tel" value={f.whatsapp} onChange={set("whatsapp")} /></Field>
          {tipo === "professor" && (
            <>
              <Field label="E-mail de acesso (opcional)"><input className="input" type="email" value={f.email} onChange={set("email")} /></Field>
              <Field label="Senha temporária"><input className="input" value={f.senha} onChange={set("senha")} placeholder="Mínimo 6 caracteres" /></Field>
            </>
          )}
          {erro && <p className="err" role="alert">{erro}</p>}
          <button type="button" className="pill-btn" onClick={addNovo}>Incluir na lista</button>
        </>
      )}
      {allowNew && <button type="button" className="ghost" onClick={() => setNovo(!novo)}>{novo ? "Escolher alguém já cadastrado" : "Cadastrar novo aqui"}</button>}
    </div>
  );
}
