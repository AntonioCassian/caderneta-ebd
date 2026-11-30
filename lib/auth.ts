import type { Pessoa, Tipo, Turma } from "./types";

export const ehGestor = (u: Pessoa) => u.tipo === "admin" || u.tipo === "secretario";
export const podeGerirTurma = ehGestor;
export const podeOferta = ehGestor;
export const podeChamada = (u: Pessoa, t: Turma) =>
  ehGestor(u) || (u.tipo === "professor" && t.professores.some((p) => p.pessoaId === u.id));
export const veTurma = (u: Pessoa, t: Turma) => podeChamada(u, t) || (u.tipo === "aluno" && t.alunoIds.includes(u.id));
export const podeCadastrar = (u: Pessoa, tipo: Tipo) =>
  u.tipo === "admin" || (u.tipo === "secretario" && (tipo === "aluno" || tipo === "professor"));
export const veLista = (u: Pessoa, tipo: Tipo) =>
  podeCadastrar(u, tipo) || (u.tipo === "professor" && tipo === "aluno");

export function menu(u: Pessoa) {
  const itens = [{ href: "/", label: "Turmas" }];
  (["aluno", "professor", "secretario", "admin"] as Tipo[]).forEach((t) => {
    if (veLista(u, t)) itens.push({ href: `/pessoas/${t}`, label: { aluno: "Alunos", professor: "Professores", secretario: "Secretaria", admin: "Administradores" }[t] });
  });
  return itens;
}
