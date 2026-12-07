import { SUBJECTS } from '../data/questions'

function SubjectSelect({ player, onPick }) {
  return (
    <div className="subjects">
      <h1>Hi, {player.name}! Pick a subject</h1>

      <div className="subject-grid">
        {SUBJECTS.map((subject) => (
          <button
            key={subject.id}
            className="subject-card"
            style={{ background: subject.color }}
            onClick={() => onPick(subject)}
          >
            <span className="subject-icon">{subject.icon}</span>
            <span className="subject-name">{subject.name}</span>
            <span className="subject-count">{subject.questions.length} questions</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default SubjectSelect