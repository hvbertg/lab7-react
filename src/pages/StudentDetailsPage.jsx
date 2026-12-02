import { useParams, Link } from "react-router";

export default function StudentDetailsPage({ students }) {
  const { id } = useParams();
  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return (
      <main className="container">
        <p>Nie znaleziono studenta o ID {id}.</p>
        <Link to="/students">← Wróć do listy</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h2>{student.fullName}</h2>
      <p><strong>E-mail:</strong> {student.email}</p>
      <p><strong>Miasto:</strong> {student.city}</p>
      <p><strong>Kierunek:</strong> {student.fieldOfStudy}</p>
      <p><strong>Rok:</strong> {student.year}</p>
      <p><strong>Status:</strong> {student.active ? "Aktywny" : "Nieaktywny"}</p>
      <p><strong>Utworzono:</strong> {new Date(student.createdAt).toLocaleString("pl-PL")}</p>
      <Link to="/students">← Wróć do listy</Link>
    </main>
  );
}