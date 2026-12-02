import { useState } from "react";
import StudentSummary from "../components/StudentSummary";
import StudentFilters from "../components/StudentFilters";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import StudentDetails from "../components/StudentDetails";
import { filterAndSortStudents } from "../utils/studentFilters";

export default function StudentsPage({
  students,
  onAdd,
  onDelete,
  onToggleActive,
  onReset,
}) {
  const [selectedId, setSelectedId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [fieldOfStudy, setFieldOfStudy] = useState("");
  const [order, setOrder] = useState("asc");

  const activeCount = students.filter((s) => s.active).length;
  const availableFields = [...new Set(students.map((s) => s.fieldOfStudy))];
  const visibleStudents = filterAndSortStudents(students, {
    searchQuery,
    fieldOfStudy,
    order,
  });

  const selectedStudent = students.find((s) => s.id === selectedId) || null;
  const existingEmails = students.map((s) => s.email);

  function handleDelete(id) {
    onDelete(id);
    setSelectedId((current) => (current === id ? null : current));
  }

  return (
    <main className="container">
      <div className="toolbar">
        <button type="button" onClick={() => setIsFormOpen((open) => !open)}>
          {isFormOpen ? "Ukryj formularz" : "Dodaj studenta"}
        </button>
        <button type="button" onClick={onReset}>
          Przywróć dane przykładowe
        </button>
      </div>

      {isFormOpen && (
        <StudentForm onAdd={onAdd} existingEmails={existingEmails} />
      )}

      <StudentSummary
        total={students.length}
        active={activeCount}
        filteredCount={visibleStudents.length}
      />

      <StudentFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        fieldOfStudy={fieldOfStudy}
        onFieldChange={setFieldOfStudy}
        fields={availableFields}
        order={order}
        onOrderChange={setOrder}
      />

      <div className="layout">
        <StudentList
          students={visibleStudents}
          totalCount={students.length}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDelete={handleDelete}
          onToggleActive={onToggleActive}
        />
        <StudentDetails student={selectedStudent} />
      </div>
    </main>
  );
}