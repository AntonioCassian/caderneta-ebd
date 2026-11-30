import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = { title: "Caderneta · Escola Bíblica", description: "Turmas, chamada e ofertas da escola bíblica." };

export default function RootLayout({ children }:
   { children: React.ReactNode }) {
  return (
   <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="desktop-warning">
          <div className="warning-card">
            <h2>Acesso exclusivo para celular</h2>

            <p>
              Este sistema foi desenvolvido para utilização
              em dispositivos móveis.
            </p>

            <span>
              Acesse pelo seu smartphone para continuar.
            </span>
          </div>
        </div>

        <div className="shell">
          <StoreProvider>
            {children}
          </StoreProvider>
        </div>
      </body>
    </html>
  );
}
