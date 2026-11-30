import type { State } from "./types";

export const seed: State = {
  pessoas: [
    { id: "u1", nome: "Antonio", tipo: "admin", email: "admin@igreja.com", senha: "admin123" },
    { id: "u2", nome: "Marta", tipo: "secretario", email: "financeiro@igreja.com", senha: "123456" },
    { id: "u3", nome: "Teste", tipo: "professor", email: "prof@igreja.com", senha: "123456" },
    { id: "u4", nome: "Teste Aluno", tipo: "aluno", email: "aluno@igreja.com", senha: "123456" },
  ],
  turmas: [
    { id: "jovens", nome: "Jovens", categoria: "Jovens", modalidade: "Presencial", local: "", ativa: true,
      professores: [{ pessoaId: "u3", papel: "Titular" }], alunoIds: ["u4"] },
    { id: "adultos", nome: "Adultos", categoria: "Adultos", modalidade: "Presencial", local: "", ativa: true, professores: [], alunoIds: [] },
  ],
  chamadas: {}, ofertas: {}, sessaoId: null,
};
