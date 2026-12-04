import { useState, useEffect } from 'react';
import './App.css';

type Student = {
  id: number;
  name: string;
  email: string;
  phone: string;
  course: string;
};

function App() {
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const savedStudents = localStorage.getItem('students');
      return savedStudents ? (JSON.parse(savedStudents) as Student[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('Computer Science');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      alert('Please fill all fields');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      alert('Please enter a valid email');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert('Enter a valid 10-digit phone number');
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...student, name, email, phone, course }
            : student
        )
      );
      setEditId(null);
    } else {
      const newStudent: Student = {
        id: Date.now(),
        name,
        email,
        phone,
        course,
      };
      setStudents([...students, newStudent]);
    }

    setName('');
    setEmail('');
    setPhone('');
    setCourse('Computer Science');
  };

  const handleEdit = (student: Student) => {
    setName(student.name);
    setEmail(student.email);
    setPhone(student.phone);
    setCourse(student.course);
    setEditId(student.id);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Student Management</h1>
          <p>Manage your student records easily</p>
        </div>
        <span className="admin">Admin Dashboard</span>
      </header>

      <main className="container">
        <div className="stats">
          <div className="stat-card">
            <span>Total Students</span>
            <h2>{students.length}</h2>
          </div>
          <div className="stat-card">
            <span>Available Courses</span>
            <h2>5+</h2>
          </div>
        </div>

        <section className="form-section">
          <h2>{editId !== null ? 'Edit Student' : 'Register New Student'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Student Name</label>
                <input
                  type="text"
                  placeholder="Enter student name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label>Course</label>
                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                >
                  <option>Computer Science</option>
                  <option>Information Technology</option>
                  <option>Artificial Intelligence</option>
                  <option>Electronics</option>
                  <option>Mechanical</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="add-btn">
                {editId !== null ? 'Update Student' : '+ Add Student'}
              </button>
              {editId !== null && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => {
                    setEditId(null);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setCourse('Computer Science');
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="table-section">
          <div className="table-header">
            <h2>Student Details</h2>
            <input
              className="search"
              type="search"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.course}</td>
                    <td className="actions">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredStudents.length === 0 && (
                  <tr>
                    <td colSpan={5} className="empty">
                      No students found. Register a new student!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
