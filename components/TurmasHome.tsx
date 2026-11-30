"use client";
import Link from "next/link";
import { podeGerirTurma, veTurma } from "@/lib/auth";
import { useStore } from "@/lib/store";
import ClassList from "./ClassList";
import Screen from "./Screen";

export default function TurmasHome() {
  const { state, user } = useStore();
  const visiveis = user ? state.turmas.filter((t) => veTurma(user, t)) : [];
  const ativas = visiveis.filter((t) => t.ativa).length;
  return (
    <Screen title="Turmas" subtitle={`${ativas} ativas · ${visiveis.length - ativas} inativas`}>
      {user && podeGerirTurma(user) && <Link href="/turmas/nova" className="primary" style={{ textAlign: "center" }}>Nova turma</Link>}
      <ClassList turmas={visiveis} />
    </Screen>
  );
}
