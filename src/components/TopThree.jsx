const MEDALS = ['🥇', '🥈', '🥉']

function TopThree({ entries, highlightId }) {
  if (entries.length === 0) {
    return <p className="empty">No scores yet, be the first!</p>
  }

  return (
    <ol className="top-three">
      {entries.map((e, i) => (
        <li key={e.id} className={e.id === highlightId ? 'top-row me' : 'top-row'}>
          <span className="medal">{MEDALS[i]}</span>
          <span className="top-name">
            {e.name}
            <small>
              {e.role === 'teacher' ? `Teacher · ${e.course}` : `${e.course} · Year ${e.year}`}
            </small>
          </span>
          <span className="top-score">{e.score}</span>
        </li>
      ))}
    </ol>
  )
}

export default TopThree