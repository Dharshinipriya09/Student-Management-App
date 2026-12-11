import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [regNo, setRegNo] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [students, setStudents] = useState([])

  function handleSubmit(e) {
    e.preventDefault()

    const newStudent = {
      name,
      regNo,
      email,
      department
    }

    setStudents([...students, newStudent])

    setName('')
    setRegNo('')
    setEmail('')
    setDepartment('')
  }
  function handleDelete(index) {
    const updatedStudents = students.filter(
      (_, i) => i !== index
    )
    setStudents(updatedStudents)
  }

  return (
    <div className="container">
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          placeholder="Register Number"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />

        <button type="submit">Register Student</button>
      </form>

      <h2>Registered Students</h2>

      {students.map((student, index) => (
        <div className="student-card" key={index}>
          <p>Name: {student.name}</p>
          <p>Register No: {student.regNo}</p>
          <p>Email: {student.email}</p>
          <p>Department: {student.department}</p>
          <button onClick={() => handleDelete(index)}></button>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default App
