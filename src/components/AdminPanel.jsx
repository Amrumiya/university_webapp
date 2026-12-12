import { useState } from 'react'
import { ADMIN_PIN } from '../data/questions'
import { clearScores, loadScores } from '../data/storage'
import { T } from '../texts'
import { isMuted, setMuted } from '../sound'
function AdminPanel({ onClose }) {
  const [pin, setPin] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState('')
const [muted, setMutedState] = useState(isMuted())

function toggleSound() {
  setMuted(!muted)
  setMutedState(!muted)
}
  function handleUnlock(e) {
    e.preventDefault()
    if (pin === ADMIN_PIN) {
      setUnlocked(true)
      setError('')
    } else {
      setError(T.wrongPin)
      setPin('')
    }
  }

  function handleClear() {
    clearScores()
    setConfirming(false)
    setMessage(T.deleted)
  }

  return (
    <div className="overlay">
      <div className="admin">
        <h1>{T.admin}</h1>

        {!unlocked ? (
          <form className="admin-form" onSubmit={handleUnlock}>
            <input
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="PIN"
              autoFocus
            />
            {error && <p className="admin-error">{error}</p>}
            <button type="submit" className="primary">{T.unlock}</button>
          </form>
        ) : (
          <div className="admin-form">
            <p className="admin-info">{T.savedRounds(loadScores().length)}</p>
          <button className="secondary" onClick={toggleSound}>
  {muted ? T.soundOff : T.soundOn}
</button>
            {message && <p className="admin-ok">{message}</p>}

            {!confirming ? (
              <button className="danger" onClick={() => setConfirming(true)}>
                {T.deleteAll}
              </button>
            ) : (
              <>
                <p className="admin-error">{T.confirmDelete}</p>
                <div className="button-row">
                  <button className="secondary" onClick={() => setConfirming(false)}>
                    {T.cancel}
                  </button>
                  <button className="danger" onClick={handleClear}>
                    {T.yesDelete}
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <button className="secondary" onClick={onClose}>{T.close}</button>
      </div>
    </div>
  )
}

export default AdminPanel