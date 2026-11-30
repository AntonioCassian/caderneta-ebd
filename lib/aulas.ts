import type { Marca, Turma } from "./types";

export type Trimestre = { ano: number; n: number; label: string; inicio: string; fim: string };
const iso = (d: Date) => d.toISOString().slice(0, 10);
const utc = (data: string) => new Date(`${data}T00:00:00Z`);

export const hojeISO = () => iso(new Date());
export const trimestre = (ano: number, n: number): Trimestre => ({
  ano, n, label: `${n}º trimestre de ${ano}`,
  inicio: iso(new Date(Date.UTC(ano, (n - 1) * 3, 1))), fim: iso(new Date(Date.UTC(ano, n * 3, 0))),
});
export const trimestreDe = (data: string) => trimestre(utc(data).getUTCFullYear(), Math.floor(utc(data).getUTCMonth() / 3) + 1);
export const trimestreAtual = () => trimestreDe(hojeISO());
export const ehDomingo = (data: string) => /^\d{4}-\d{2}-\d{2}$/.test(data) && utc(data).getUTCDay() === 0;

/** Os domingos do trimestre. Hoje são calculados aqui; troque por uma chamada ao backend quando ele existir. */
export function domingos(t: Trimestre): string[] {
  const out: string[] = [];
  const d = utc(t.inicio), fim = utc(t.fim);
  while (d.getUTCDay() !== 0) d.setUTCDate(d.getUTCDate() + 1);
  for (; d <= fim; d.setUTCDate(d.getUTCDate() + 7)) out.push(iso(d));
  return out;
}

export const dataLonga = (data: string) =>
  utc(data).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

export function resumoPresenca(chamadas: Record<string, Record<string, Marca>>, turma: Turma, datas: string[]) {
  let presentes = 0, total = 0, aulas = 0;
  for (const d of datas) {
    const m = chamadas[`${turma.id}:${d}`];
    if (!m) continue;
    aulas++;
    for (const id of turma.alunoIds) { total++; if (m[id] === "presente") presentes++; }
  }
  return { aulas, pct: total ? Math.round((presentes / total) * 100) : 0 };
}
