// Figures are placeholders until they come from the projects database.
const stats = [
  { value: "1,240", label: "Projects shipped" },
  { value: "3,800", label: "Student builders" },
  { value: "410", label: "Cross-team collaborations" },
  { value: "14", label: "Departments" },
];

export function Stats() {
  return (
    <section className="stats" aria-label="GEU Build Hub in numbers">
      <dl className="container stats__grid">
        {stats.map((s) => (
          <div className="stats__item" key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
