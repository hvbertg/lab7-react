export default function StudentSummary({ total, active, filteredCount }) {
  return (
    <section className="summary" aria-label="Podsumowanie">
      <p>Wszyscy studenci: <strong>{total}</strong></p>
      <p>Aktywni studenci: <strong>{active}</strong></p>
      <p>Wyniki filtrowania: <strong>{filteredCount}</strong></p>
    </section>
  );
}