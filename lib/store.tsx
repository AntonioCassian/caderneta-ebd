"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Marca, Oferta, Papel, Pessoa, State, Turma } from "./types";
import { seed } from "./seed";

type NovaTurma = Omit<Turma, "id" | "professores" | "alunoIds">;
type Ctx = {
  ready: boolean; state: State; user: Pessoa | null;
  login: (email: string, senha: string) => boolean; logout: () => void;
  addPessoa: (p: Omit<Pessoa, "id">, vinculo?: { turmaId: string; papel?: Papel }) => string;
  addTurma: (t: NovaTurma, professores: { pessoaId: string; papel: Papel }[], alunoIds: string[]) => string;
  vincular: (turmaId: string, pessoaId: string, papel?: Papel) => void;
  desvincular: (turmaId: string, pessoaId: string) => void;
  setMarca: (chave: string, pessoaId: string, m: Marca) => void;
  marcarTodos: (chave: string, ids: string[], m: Marca) => void;
  setOferta: (chave: string, o: Oferta) => void;
};

const KEY = "caderneta:v1";
const uid = () => Math.random().toString(36).slice(2, 10);
const StoreCtx = createContext<Ctx | null>(null);
export const useStore = () => {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore fora do StoreProvider");
  return c;
};

function link(t: Turma, p: Pick<Pessoa, "id" | "tipo">, papel?: Papel): Turma {
  if (p.tipo === "professor")
    return { ...t, professores: [...t.professores.filter((x) => x.pessoaId !== p.id), { pessoaId: p.id, papel: papel ?? "Titular" }] };
  if (p.tipo === "aluno") return { ...t, alunoIds: [...new Set([...t.alunoIds, p.id])] };
  return t;
}

// Tudo fica no navegador (localStorage). Troque estas funções por chamadas ao backend quando ele existir.
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(seed);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setState(JSON.parse(raw)); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }, [state, ready]);

  const user = state.pessoas.find((p) => p.id === state.sessaoId) ?? null;

  const value: Ctx = {
    ready, state, user,
    login(email, senha) {
      const p = state.pessoas.find((x) => x.email && x.senha && x.email.toLowerCase() === email.trim().toLowerCase() && x.senha === senha);
      if (p) setState((s) => ({ ...s, sessaoId: p.id }));
      return !!p;
    },
    logout: () => setState((s) => ({ ...s, sessaoId: null })),
    addPessoa(p, vinculo) {
      const id = uid();
      setState((s) => ({
        ...s, pessoas: [...s.pessoas, { ...p, id }],
        turmas: vinculo ? s.turmas.map((t) => (t.id === vinculo.turmaId ? link(t, { id, tipo: p.tipo }, vinculo.papel) : t)) : s.turmas,
      }));
      return id;
    },
    addTurma(t, professores, alunoIds) {
      const id = uid();
      setState((s) => ({ ...s, turmas: [...s.turmas, { ...t, id, professores, alunoIds }] }));
      return id;
    },
    vincular: (turmaId, pessoaId, papel) =>
      setState((s) => {
        const p = s.pessoas.find((x) => x.id === pessoaId);
        return p ? { ...s, turmas: s.turmas.map((t) => (t.id === turmaId ? link(t, p, papel) : t)) } : s;
      }),
    desvincular: (turmaId, pessoaId) =>
      setState((s) => ({
        ...s, turmas: s.turmas.map((t) => t.id !== turmaId ? t : {
          ...t, professores: t.professores.filter((x) => x.pessoaId !== pessoaId), alunoIds: t.alunoIds.filter((x) => x !== pessoaId),
        }),
      })),
    setMarca: (chave, pessoaId, m) =>
      setState((s) => ({ ...s, chamadas: { ...s.chamadas, [chave]: { ...s.chamadas[chave], [pessoaId]: m } } })),
    marcarTodos: (chave, ids, m) =>
      setState((s) => ({ ...s, chamadas: { ...s.chamadas, [chave]: { ...s.chamadas[chave], ...Object.fromEntries(ids.map((i) => [i, m])) } } })),
    setOferta: (chave, o) => setState((s) => ({ ...s, ofertas: { ...s.ofertas, [chave]: o } })),
  };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}
