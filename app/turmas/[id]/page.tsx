import TurmaDetail from "@/components/TurmaDetail";
export default async function TurmaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <TurmaDetail id={id} />;
}
