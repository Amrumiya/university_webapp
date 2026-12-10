import { SUBJECTS } from '../data/questions'
import { getTopThree } from '../data/storage'
import TopThree from '../components/TopThree'
import { T } from '../texts'

function Leaderboard({ onBack }) {
  return (
    <div className="leaderboard">
      <h1>{T.winnersTitle}</h1>

      <div className="leaderboard-grid">
        {SUBJECTS.map((subject) => (
          <div
            key={subject.id}
            className="leaderboard-card"
            style={{ borderTopColor: subject.color }}
          >
            <h2>{subject.icon} {subject.name}</h2>
            <TopThree entries={getTopThree(subject.id)} />
          </div>
        ))}
      </div>

      <button className="primary" onClick={onBack}>
        ← {T.back}
      </button>
    </div>
  )
}

export default Leaderboard