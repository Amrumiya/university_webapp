import { getTopThree } from '../data/storage'
import TopThree from '../components/TopThree'

function Results({ player, subject, result, onNextPlayer, onShowLeaderboard }) {
  const top = getTopThree(subject.id)
  const madeTop3 = top.some((e) => e.id === result.entryId)

  return (
    <div className="results">
      <h1>🎉 Well done, {player.name}!</h1>
      <p className="results-score">{result.score} pts</p>
      <p className="results-sub">
        {subject.icon} {subject.name} · {result.correct} / {result.total} correct
      </p>
      {madeTop3 && <p className="results-badge">You made the Top 3! 🏆</p>}

      <h2>Top 3 in {subject.name}</h2>
      <TopThree entries={top} highlightId={result.entryId} />

      <div className="button-row">
        <button className="secondary" onClick={onShowLeaderboard}>
          🏆 All winners
        </button>
        <button className="primary" onClick={onNextPlayer}>
          Next player →
        </button>
      </div>
    </div>
  )
}

export default Results