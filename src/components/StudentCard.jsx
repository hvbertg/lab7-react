import { Link } from "react-router";

export default function StudentCard({
  student,
  selected,
  onSelect,
  onDelete,
  onToggleActive,
}) {
  return (
    <article className={selected ? "student-card selected" : "student-card"}>
      <h2>{student.fullName}</h2>
      <p>{student.email}</p>
      <p>{student.city}</p>
      <p>{student.fieldOfStudy}, rok {student.year}</p>

      <div className="card-actions">
        <label>
          <input
            type="checkbox"
            checked={student.active}
            onChange={() => onToggleActive(student.id)}
          />
          Aktywny
        </label>

        <button type="button" onClick={() => onSelect(student.id)}>
          Podgląd
        </button>

        <Link to={`/students/${student.id}`} className="details-link">
          Strona szczegółów
        </Link>

        <button
          type="button"
          aria-label={`Usuń ${student.fullName}`}
          onClick={() => onDelete(student.id)}
        >
          Usuń
        </button>
      </div>
    </article>
  );
}