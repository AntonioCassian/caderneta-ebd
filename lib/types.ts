export type Tipo = "admin" | "secretario" | "professor" | "aluno";
export type Papel = "Titular" | "Suplente";
export type Marca = "presente" | "ausente";
export type Pessoa = { id: string; nome: string; tipo: Tipo; nascimento?: string; whatsapp?: string; email?: string; senha?: string };
export type Turma = {
  id: string; nome: string; categoria: string; modalidade: "Presencial" | "Online"; local: string; ativa: boolean;
  professores: { pessoaId: string; papel: Papel }[]; alunoIds: string[];
};
export type Oferta = { valor: number; nota: string };
export type State = {
  pessoas: Pessoa[]; turmas: Turma[];
  chamadas: Record<string, Record<string, Marca>>; // chave: "turmaId:AAAA-MM-DD"
  ofertas: Record<string, Oferta>; sessaoId: string | null;
};

export const tipos: Tipo[] = ["admin", "secretario", "professor", "aluno"];
export const tipoLabel: Record<Tipo, string> = { admin: "Administrador(a)", secretario: "Secretário(a)", professor: "Professor(a)", aluno: "Aluno(a)" };
export const tipoPlural: Record<Tipo, string> = { admin: "Administradores", secretario: "Secretaria", professor: "Professores", aluno: "Alunos" };
export const tipoHint: Record<Tipo, string> = {
  admin: "Acesso total ao sistema.",
  secretario: "Cuida do financeiro e acessa a chamada de todas as turmas.",
  professor: "Lança a chamada das turmas em que atua.",
  aluno: "Pode ter acesso só para consultar a própria presença.",
};
