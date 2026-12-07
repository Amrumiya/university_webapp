import { useState } from 'react'
import { ADMIN_PIN } from '../data/questions'
import { clearScores, loadScores } from '../data/storage'

function AdminPanel({ onClose }) {
  const [pin, setPin] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState('')

  function handleUnlock(e) {
    e.preventDefault()
    if (pin === ADMIN_PIN) {
      setUnlocked(true)
      setError('')
    } else {
      setError('Wrong PIN')
      setPin('')
    }
  }

  function handleClear() {
    clearScores()
    setConfirming(false)
    setMessage('All scores deleted ✅')
  }

  return (
    <div className="overlay">
      <div className="admin">
        <h1>⚙️ Admin</h1>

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
            <button type="submit" className="primary">Unlock</button>
          </form>
        ) : (
          <div className="admin-form">
            <p className="admin-info">Saved rounds: {loadScores().length}</p>
            {message && <p className="admin-ok">{message}</p>}

            {!confirming ? (
              <button className="danger" onClick={() => setConfirming(true)}>
                🗑 Delete all scores
              </button>
            ) : (
              <>
                <p className="admin-error">This can't be undone. Are you sure?</p>
                <div className="button-row">
                  <button className="secondary" onClick={() => setConfirming(false)}>
                    Cancel
                  </button>
                  <button className="danger" onClick={handleClear}>
                    Yes, delete
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <button className="secondary" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

export default AdminPanel