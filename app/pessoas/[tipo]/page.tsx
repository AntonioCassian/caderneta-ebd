import { notFound } from "next/navigation";
import PersonList from "@/components/PersonList";
import { tipos, type Tipo } from "@/lib/types";

export default async function PessoasPage({ params }: { params: Promise<{ tipo: string }> }) {
  const { tipo } = await params;
  if (!tipos.includes(tipo as Tipo)) notFound();
  return <PersonList tipo={tipo as Tipo} />;
}
