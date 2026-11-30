"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { menu } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { tipoLabel } from "@/lib/types";

export default function Drawer({ onClose }: { onClose: () => void }) {
  const path = usePathname();
  const router = useRouter();
  const { user, logout } = useStore();
  return (
    <div className="scrim" onClick={onClose}>
      <nav className="drawer" aria-label="Menu principal" onClick={(e) => e.stopPropagation()}>
        <h2>Caderneta</h2>
        {user && <p style={{ opacity: .75, marginBottom: 16 }}>{user.nome} · {tipoLabel[user.tipo]}</p>}
        {user && menu(user).map((l) => (
          <Link key={l.href} href={l.href} onClick={onClose} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>
        ))}
        <button className="ghost" style={{ color: "#fff", marginTop: 16 }} onClick={() => { logout(); onClose(); router.replace("/login"); }}>Sair</button>
      </nav>
    </div>
  );
}
