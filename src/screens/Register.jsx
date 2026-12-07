import { useState } from 'react'

const YEARS = [1, 2, 3, 4, 5]

function Register({ onDone, onShowLeaderboard }) {
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [role, setRole] = useState('') // 'student' or 'teacher'
  const [year, setYear] = useState(null)

  // Continue only unlocks when everything needed is filled in
  const isValid =
    name.trim() !== '' &&
    course.trim() !== '' &&
    role !== '' &&
    (role === 'teacher' || year !== null)

  function handleSubmit(e) {
    e.preventDefault() // stop the page from reloading
    if (!isValid) return
    onDone({
      name: name.trim(),
      course: course.trim(),
      role,
      year: role === 'student' ? year : null,
    })
  }

  function chooseTeacher() {
    setRole('teacher')
    setYear(null) // teachers don't have a year of study
  }

  return (
    <form className="register" onSubmit={handleSubmit}>
      <h1>Who's playing?</h1>

      <label className="field">
        <span>Full name</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Anna Ivanova"
          maxLength={40}
        />
      </label>

      <label className="field">
        <span>Course</span>
        <input
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder="e.g. Computer Science"
          maxLength={40}
        />
      </label>

      <div className="field">
        <span>I am a</span>
        <div className="choice-row">
          <button
            type="button"
            className={role === 'student' ? 'choice selected' : 'choice'}
            onClick={() => setRole('student')}
          >
            🎓 Student
          </button>
          <button
            type="button"
            className={role === 'teacher' ? 'choice selected' : 'choice'}
            onClick={chooseTeacher}
          >
            👨‍🏫 Teacher
          </button>
        </div>
      </div>

      {role === 'student' && (
        <div className="field">
          <span>Year of study</span>
          <div className="choice-row">
            {YEARS.map((y) => (
              <button
                key={y}
                type="button"
                className={year === y ? 'choice selected' : 'choice'}
                onClick={() => setYear(y)}
              >
                {y}
              </button>
            ))}
          </div>
        </div>
      )}

      <button type="submit" className="primary" disabled={!isValid}>
        Continue →
      </button>
           <button type="button" className="winners-button" onClick={onShowLeaderboard}>
        <span className="trophy">🏆</span>
        See winners
      </button>
    </form>
  )
}

export default Register