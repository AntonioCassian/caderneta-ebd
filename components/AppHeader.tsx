"use client";
import Link from "next/link";
import { useState } from "react";
import Drawer from "./Drawer";

type Props = { title: string; subtitle?: string; backHref?: string };

export default function AppHeader({ title, subtitle, backHref }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="header">
        {backHref ? (
          <Link href={backHref} className="icon-btn" aria-label="Voltar" style={{ display: "grid", placeItems: "center" }}>←</Link>
        ) : (
          <button className="icon-btn" aria-label="Abrir menu" onClick={() => setOpen(true)}>☰</button>
        )}
        <div className="grow">
          <h1>{title}</h1>
          {subtitle && <small>{subtitle}</small>}
        </div>
      </header>
      {open && <Drawer onClose={() => setOpen(false)} />}
    </>
  );
}
