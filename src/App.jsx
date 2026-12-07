import { useState, useEffect } from 'react'
import Header from './components/Header'
import AdminPanel from './components/AdminPanel'
import Register from './screens/Register'
import SubjectSelect from './screens/SubjectSelect'
import Quiz from './screens/Quiz'
import Results from './screens/Results'
import Leaderboard from './screens/Leaderboard'
import { saveScore } from './data/storage'
import { IDLE_SECONDS } from './data/questions'
import './App.css'

function App() {
  // Screens: 'register' → 'subjects' → 'quiz' → 'results'  (+ 'leaderboard')
  const [screen, setScreen] = useState('register')
  const [player, setPlayer] = useState(null)
  const [subject, setSubject] = useState(null)
  const [result, setResult] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [resetKey, setResetKey] = useState(0) // changing this gives a fresh, empty form

  // 💤 Go back to a clean start screen if nobody touches anything for a while
  useEffect(() => {
    if (screen === 'quiz') return // the quiz has its own timer

    let timer
    function restartTimer() {
      clearTimeout(timer)
      timer = setTimeout(() => {
        setScreen('register')
        setResetKey((k) => k + 1)
      }, IDLE_SECONDS * 1000)
    }

    restartTimer()
    window.addEventListener('pointerdown', restartTimer)
    window.addEventListener('keydown', restartTimer)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('pointerdown', restartTimer)
      window.removeEventListener('keydown', restartTimer)
    }
  }, [screen])

  function handleRegistered(newPlayer) {
    setPlayer(newPlayer)
    setScreen('subjects')
  }

  function handleSubjectPicked(pickedSubject) {
    setSubject(pickedSubject)
    setScreen('quiz')
  }

  function handleQuizFinished(quizResult) {
    const entry = saveScore({
      name: player.name,
      course: player.course,
      role: player.role,
      year: player.year,
      subjectId: subject.id,
      score: quizResult.score,
      correct: quizResult.correct,
      total: quizResult.total,
    })
    setResult({ ...quizResult, entryId: entry.id })
    setScreen('results')
  }

  return (
    <div className="app">
      {screen !== 'quiz' && !adminOpen && (
  <button
    className="admin-button"
    onClick={() => setAdminOpen(true)}
    aria-label="Admin"
  >
    ⚙️
  </button>
)}
      <Header />

      <main className="content">
        {screen === 'register' && (
          <Register
            key={resetKey}
            onDone={handleRegistered}
            onShowLeaderboard={() => setScreen('leaderboard')}
          />
        )}

        {screen === 'subjects' && (
          <SubjectSelect player={player} onPick={handleSubjectPicked} />
        )}

        {screen === 'quiz' && (
          <Quiz subject={subject} onFinish={handleQuizFinished} />
        )}

        {screen === 'results' && (
          <Results
            player={player}
            subject={subject}
            result={result}
            onNextPlayer={() => setScreen('register')}
            onShowLeaderboard={() => setScreen('leaderboard')}
          />
        )}

        {screen === 'leaderboard' && (
          <Leaderboard onBack={() => setScreen('register')} />
        )}
      </main>

      {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}
    </div>
  )
}

export default App