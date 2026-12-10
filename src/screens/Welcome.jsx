import { T } from '../texts'

function Welcome({ onPlay, onShowLeaderboard }) {
  return (
    <div className="welcome">
      <h1 className="welcome-title">{T.welcomeTitle}</h1>
      <p className="welcome-subtitle">{T.welcomeSubtitle}</p>

      <button className="play-button" onClick={onPlay}>
        <span className="play-icon">▶</span>
        {T.play}
      </button>

      <button className="winners-button" onClick={onShowLeaderboard}>
        <span className="trophy">🏆</span>
        {T.seeWinners}
      </button>
    </div>
  )
}

export default Welcome