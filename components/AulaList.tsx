"use client";
import Link from "next/link";
import { useState } from "react";
import { podeChamada } from "@/lib/auth";
import { dataLonga, domingos, hojeISO, trimestre, trimestreAtual } from "@/lib/aulas";
import { useStore } from "@/lib/store";
import type { Turma } from "@/lib/types";

export default function AulaList({ turma }: { turma: Turma }) {
  const { state, user } = useStore();
  const atual = trimestreAtual();
  const [n, setN] = useState(atual.n);
  const datas = domingos(trimestre(atual.ano, n));
  const hoje = hojeISO();
  const pode = !!user && podeChamada(user, turma);

  return (
    <>
      <select className="input" aria-label="Trimestre" value={n} onChange={(e) => setN(Number(e.target.value))} style={{ margin: "12px 0" }}>
        {[1, 2, 3, 4].map((i) => <option key={i} value={i}>{trimestre(atual.ano, i).label}</option>)}
      </select>
      {datas.map((d, i) => {
        const marcas = state.chamadas[`${turma.id}:${d}`];
        const rotulo = pode ? (marcas ? "Chamada feita" : d === hoje ? "Hoje" : "Sem chamada") : (user && marcas?.[user.id]) || "—";
        const conteudo = (
          <>
            <div className="avatar" aria-hidden>{i + 1}</div>
            <div className="grow"><b>Lição {i + 1}</b><br /><small>{dataLonga(d)}</small></div>
            <span className={`badge ${marcas || d === hoje ? "" : "off"}`}>{rotulo}</span>
          </>
        );
        return pode
          ? <Link key={d} href={`/turmas/${turma.id}/aulas/${d}`} className="row">{conteudo}</Link>
          : <div key={d} className="row">{conteudo}</div>;
      })}
    </>
  );
}
