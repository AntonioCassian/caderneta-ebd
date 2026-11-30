export default function Field({ label, group, children }: { label: string; group?: boolean; children: React.ReactNode }) {
  const Tag = group ? "div" : "label";
  return <Tag className="field"><span>{label}</span>{children}</Tag>;
}
