"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import type { Pessoa } from "@/lib/types";
import AppHeader from "./AppHeader";

type Props = { title: string; subtitle?: string; backHref?: string; allow?: (u: Pessoa) => boolean; children: React.ReactNode };

/** Cabeçalho + proteção de rota: sem login vai para /login; sem permissão mostra aviso. */
export default function Screen({ title, subtitle, backHref, allow, children }: Props) {
  const { ready, user } = useStore();
  const router = useRouter();
  useEffect(() => { if (ready && !user) router.replace("/login"); }, [ready, user, router]);
  if (!ready || !user) return <p className="empty page">Carregando…</p>;
  return (
    <>
      <AppHeader title={title} subtitle={subtitle} backHref={backHref} />
      <main className="page">
        {!allow || allow(user) ? children : <p className="empty">Você não tem acesso a esta tela.</p>}
      </main>
    </>
  );
}
