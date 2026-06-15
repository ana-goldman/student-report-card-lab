import { useState } from 'react'
import { students } from './data/students'
import StudentCard from './components/StudentCard/StudentCard'
import ReportCard from './components/ReportCard/ReportCard'
import './App.css'

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null)

  const handleStudentClick = (student) => {
    setSelectedStudent(student)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Student Report Cards
        </h1>
      </header>

      <main className="max-w-6xl mx-auto">
        {/* Student Cards Section */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Select a Student
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* TODO: Map through students and render StudentCard components */}
            {students.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                isSelected={selectedStudent?.id === student.id}
                onClick={() => handleStudentClick(student)}
              />
            ))}
          </div>
        </section>

        {/* Report Card Section */}
        <section>
          {/* TODO: Conditionally render ReportCard when a student is selected */}
          {selectedStudent ? (
            <>
              <ReportCard student={selectedStudent} />
              <button
                className="block mx-auto mt-6 px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800"
                onClick={() => setSelectedStudent(null)}
              >
                Clear Selection
              </button>
            </>
          ) : (
            <p className="text-center text-gray-500">
              Select a student to view their report card
            </p>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
