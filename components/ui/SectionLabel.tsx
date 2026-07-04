export function SectionLabel({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      {index && <span>{index}</span>}
      <span>{children}</span>
    </div>
  );
}
