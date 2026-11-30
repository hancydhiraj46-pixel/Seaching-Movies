
import { useState } from "react";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Dhiraj" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Anjali" }
  ]);

  const [name, setName] = useState("");
  const [search, setSearch] = useState("");

  const addStudent = () => {
    if (name.trim() === "") return;

    setStudents([
      ...students,
      {
        id: Date.now(),
        name: name.trim()
      }
    ]);

    setName("");
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(
      (student) => student.id !== id
    ));
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(
        search.toLowerCase()
      )
  );

  return (
    <div>
      <h1>Student Management System</h1>

      <h2>Total Students: {students.length}</h2>

      <input
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addStudent}>
        Add Student
      </button>

      <br /><br />

      <input
        placeholder="Search student"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredStudents.map((student) => (
          <li key={student.id}>
            {student.name}

            <button
              onClick={() => deleteStudent(student.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {filteredStudents.length === 0 && (
        <p>No students found</p>
      )}
    </div>
  );
}

export default App;
