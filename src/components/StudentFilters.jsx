export default function StudentFilters({
  searchQuery,
  onSearchChange,
  fieldOfStudy,
  onFieldChange,
  fields,
  order,
  onOrderChange,
}) {
  return (
    <section className="filters">
      <input
        type="text"
        placeholder="Szukaj po imieniu i nazwisku..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        value={fieldOfStudy}
        onChange={(e) => onFieldChange(e.target.value)}
      >
        <option value="">Wszystkie kierunki</option>
        {fields.map((field) => (
          <option key={field} value={field}>
            {field}
          </option>
        ))}
      </select>

      <select value={order} onChange={(e) => onOrderChange(e.target.value)}>
        <option value="asc">Sortuj A–Z</option>
        <option value="desc">Sortuj Z–A</option>
      </select>
    </section>
  );
}