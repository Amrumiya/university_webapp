import { SUBJECTS, QUESTIONS_PER_ROUND } from '../data/questions'
import { T } from '../texts'

function SubjectSelect({ player, onPick }) {
  return (
    <div className="subjects">
      <h1>{T.pickSubject(player.name)}</h1>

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
            <span className="subject-count">{T.questionsCount(QUESTIONS_PER_ROUND)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default SubjectSelect