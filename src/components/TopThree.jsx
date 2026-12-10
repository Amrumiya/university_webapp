import { T } from '../texts'

const MEDALS = ['🥇', '🥈', '🥉']

function TopThree({ entries, highlightId }) {
  if (entries.length === 0) {
    return <p className="empty">{T.noScores}</p>
  }

  return (
    <ol className="top-three">
      {entries.map((e, i) => (
        <li key={e.id} className={e.id === highlightId ? 'top-row me' : 'top-row'}>
          <span className="medal">{MEDALS[i]}</span>
          <span className="top-name">
            {e.name}
            <small>
              {e.role === 'teacher' ? T.teacherLine(e.course) : T.studentLine(e.course, e.year)}
            </small>
          </span>
          <span className="top-score">{e.score}</span>
        </li>
      ))}
    </ol>
  )
}

export default TopThree