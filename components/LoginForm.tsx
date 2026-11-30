"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import Field from "./Field";

export default function LoginForm() {
  const { ready, user, login } = useStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  useEffect(() => { if (ready && user) router.replace("/"); }, [ready, user, router]);

  function entrar(e: React.FormEvent) {
    e.preventDefault();
    if (!login(email, senha)) setErro("E-mail ou senha incorretos. Confira e tente de novo.");
  }
  return (
    <main className="login">
      <section className="hero"><h1>Caderneta</h1><p style={{ opacity: .75 }}>Turmas, chamada e ofertas da escola bíblica.</p></section>
      <form className="card form" onSubmit={entrar}>
        <Field label="E-mail"><input className="input" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></Field>
        <Field label="Senha"><input className="input" type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} required /></Field>
        {erro && <p className="err" role="alert">{erro}</p>}
        <button className="primary">Entrar</button>
        <p className="hint">Demonstração: admin@igreja.com · admin123</p>
      </form>
    </main>
  );
}
