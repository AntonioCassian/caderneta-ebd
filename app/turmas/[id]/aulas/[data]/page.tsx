import AulaChamada from "@/components/AulaChamada";
export default async function AulaPage({ params }: { params: Promise<{ id: string; data: string }> }) {
  const { id, data } = await params;
  return <AulaChamada turmaId={id} data={data} />;
}
