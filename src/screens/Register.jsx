import { useState } from 'react'
import { T } from '../texts'

const YEARS = [1, 2, 3, 4, 5]

function Register({ onDone }) {
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [role, setRole] = useState('') // 'student' or 'teacher'
  const [year, setYear] = useState(null)

  const isValid =
    name.trim() !== '' &&
    course.trim() !== '' &&
    role !== '' &&
    (role === 'teacher' || year !== null)

  function handleSubmit(e) {
    e.preventDefault()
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
    setYear(null)
  }

  return (
    <form className="register" onSubmit={handleSubmit}>
      <h1>{T.registerTitle}</h1>

      <label className="field">
        <span>{T.fullName}</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={T.fullNamePlaceholder}
          maxLength={40}
        />
      </label>

      <label className="field">
        <span>{T.course}</span>
        <input
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          placeholder={T.coursePlaceholder}
          maxLength={40}
        />
      </label>

      <div className="field">
        <span>{T.whoAreYou}</span>
        <div className="choice-row">
          <button
            type="button"
            className={role === 'student' ? 'choice selected' : 'choice'}
            onClick={() => setRole('student')}
          >
            🎓 {T.student}
          </button>
          <button
            type="button"
            className={role === 'teacher' ? 'choice selected' : 'choice'}
            onClick={chooseTeacher}
          >
            👨‍🏫 {T.teacher}
          </button>
        </div>
      </div>

      {role === 'student' && (
        <div className="field">
          <span>{T.yearOfStudy}</span>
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
        {T.continue} →
      </button>
    </form>
  )
}

export default Register