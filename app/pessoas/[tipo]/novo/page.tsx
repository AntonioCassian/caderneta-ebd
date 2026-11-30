import { notFound } from "next/navigation";
import PersonForm from "@/components/PersonForm";
import { tipos, type Tipo } from "@/lib/types";

export default async function NovaPessoaPage({ params }: { params: Promise<{ tipo: string }> }) {
  const { tipo } = await params;
  if (!tipos.includes(tipo as Tipo)) notFound();
  return <PersonForm tipo={tipo as Tipo} />;
}
