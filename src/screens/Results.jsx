import { getTopThree } from '../data/storage'
import TopThree from '../components/TopThree'
import { T } from '../texts'

function Results({ player, subject, result, onNextPlayer, onShowLeaderboard }) {
  const top = getTopThree(subject.id)
  const madeTop3 = top.some((e) => e.id === result.entryId)

  return (
    <div className="results">
      <h1>{T.wellDone(player.name)}</h1>
      <p className="results-score">{result.score} {T.points}</p>
      <p className="results-sub">
        {subject.icon} {subject.name} · {T.correctOf(result.correct, result.total)}
      </p>
      {madeTop3 && <p className="results-badge">{T.madeTop3}</p>}

      <h2>{T.top3In(subject.name)}</h2>
      <TopThree entries={top} highlightId={result.entryId} />

      <div className="button-row">
        <button className="winners-button" onClick={onShowLeaderboard}>
          <span className="trophy">🏆</span>
          {T.allWinners}
        </button>
        <button className="primary" onClick={onNextPlayer}>
          {T.nextPlayer} →
        </button>
      </div>
    </div>
  )
}

export default Results