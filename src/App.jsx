import { useState, useEffect } from 'react'
import Header from './components/Header'
import AdminPanel from './components/AdminPanel'
import Welcome from './screens/Welcome'
import Register from './screens/Register'
import SubjectSelect from './screens/SubjectSelect'
import LanguageSelect from './screens/LanguageSelect'
import Quiz from './screens/Quiz'
import Results from './screens/Results'
import Leaderboard from './screens/Leaderboard'
import { saveScore } from './data/storage'
import { IDLE_SECONDS } from './data/questions'
import './App.css'

function App() {
  // Screens: 'welcome' → 'register' → 'subjects' → 'language' → 'quiz' → 'results'  (+ 'leaderboard')
  const [screen, setScreen] = useState('welcome')
  const [player, setPlayer] = useState(null)
  const [subject, setSubject] = useState(null)
  const [language, setLanguage] = useState(null)
  const [result, setResult] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [resetKey, setResetKey] = useState(0)

  // Back to the welcome page if nobody touches anything for a while
  useEffect(() => {
    if (screen === 'quiz') return

    let timer
    function restartTimer() {
      clearTimeout(timer)
      timer = setTimeout(() => {
        setScreen('welcome')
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
    setScreen('language')
  }

  function handleLanguagePicked(lang) {
    setLanguage(lang)
    setScreen('quiz')
  }

  function handleQuizFinished(quizResult) {
    const entry = saveScore({
      name: player.name,
      course: player.course,
      role: player.role,
      year: player.year,
      subjectId: subject.id,
      language,
      score: quizResult.score,
      correct: quizResult.correct,
      total: quizResult.total,
    })
    setResult({ ...quizResult, entryId: entry.id })
    setScreen('results')
  }

  function goToWelcome() {
    setScreen('welcome')
    setResetKey((k) => k + 1)
  }

  return (
    <div className="app">
      <Header />

      <main className="content">
        {screen === 'welcome' && (
          <Welcome
            onPlay={() => setScreen('register')}
            onShowLeaderboard={() => setScreen('leaderboard')}
          />
        )}

        {screen === 'register' && (
          <Register key={resetKey} onDone={handleRegistered} />
        )}

        {screen === 'subjects' && (
          <SubjectSelect player={player} onPick={handleSubjectPicked} />
        )}

        {screen === 'language' && (
          <LanguageSelect
            subject={subject}
            onPick={handleLanguagePicked}
            onBack={() => setScreen('subjects')}
          />
        )}

        {screen === 'quiz' && (
          <Quiz
            subject={subject}
            pool={subject.questions[language]}
            onFinish={handleQuizFinished}
          />
        )}

        {screen === 'results' && (
          <Results
            player={player}
            subject={subject}
            result={result}
            onNextPlayer={goToWelcome}
            onShowLeaderboard={() => setScreen('leaderboard')}
          />
        )}

        {screen === 'leaderboard' && <Leaderboard onBack={goToWelcome} />}
      </main>

      {screen !== 'quiz' && !adminOpen && (
        <button
          className="admin-button"
          onClick={() => setAdminOpen(true)}
          aria-label="Admin"
        >
          ⚙️
        </button>
      )}

      {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}
    </div>
  )
}

export default App