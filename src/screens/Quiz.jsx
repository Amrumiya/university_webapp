import { useState, useEffect } from 'react'
import { QUESTIONS_PER_ROUND, SECONDS_PER_QUESTION } from '../data/questions'
import { getTopThree } from '../data/storage'
import { startMusic, stopMusic, playTick } from '../sound'
import { T } from '../texts'

const LETTERS = ['А', 'Б', 'В', 'Г', 'Д'] // up to 5 options
const FEEDBACK_MS = 700 // pause after answering
const OVERTIME_INTRO_MS = 2500 // how long the "scores are tied" screen shows
const TICK_FROM = 5 // start ticking at this many seconds left

// Mix up the order of a list (Fisher–Yates shuffle)
function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

// Shuffle a question's options and remember where the correct one ended up
function shuffleOptions(q) {
  const order = shuffle(q.options.map((_, i) => i))
  return {
    question: q.question,
    options: order.map((i) => q.options[i]),
    answer: order.indexOf(q.answer),
  }
}

function Quiz({ subject, pool, onFinish }) {
  // Whole pool shuffled: the first 10 are the round, the rest are the reserve for overtime
  const [questions] = useState(() => shuffle(pool).map(shuffleOptions))
  const [mainCount] = useState(() => Math.min(QUESTIONS_PER_ROUND, pool.length))
  // Top-3 scores when this player started; an exact tie with one of them → overtime
  const [rivalScores] = useState(() => getTopThree(subject.id).map((e) => e.score))

  const [index, setIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION)
  const [picked, setPicked] = useState(null) // null = not answered, -1 = time ran out
  const [lastCorrect, setLastCorrect] = useState(false)
  const [score, setScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [overtime, setOvertime] = useState(false)
  const [intro, setIntro] = useState(false) // showing the "scores are tied" screen

  const current = questions[index]
  const answered = picked !== null

  // 🎵 Music while the quiz is on screen
  useEffect(() => {
    startMusic()
    return () => stopMusic()
  }, [])

  // ⏱ Countdown + tick-tock in the last seconds
  useEffect(() => {
    if (answered) return
    const deadline = Date.now() + SECONDS_PER_QUESTION * 1000
    let lastTick = null
    const timer = setInterval(() => {
      const left = Math.max(0, (deadline - Date.now()) / 1000)
      setTimeLeft(left)

      const whole = Math.ceil(left)
      if (left > 0 && whole <= TICK_FROM && whole !== lastTick) {
        lastTick = whole
        playTick(whole)
      }

      if (left === 0) {
        clearInterval(timer)
        setPicked(-1) // time's up counts as a mistake
        setLastCorrect(false)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [index, answered])

  // ➡️ After each answer: next question, overtime, or finish
  useEffect(() => {
    if (!answered || intro) return
    const t = setTimeout(() => {
      const hasMore = index + 1 < questions.length

      function next() {
        setIndex(index + 1)
        setPicked(null)
        setTimeLeft(SECONDS_PER_QUESTION)
      }

      function finish() {
        onFinish({ score, correct: correctCount, total: index + 1 })
      }

      if (!overtime) {
        if (index + 1 < mainCount) return next()
        // Round over: tied with someone in the top 3? → overtime
        if (hasMore && rivalScores.includes(score)) {
          setOvertime(true)
          setIntro(true)
          return
        }
        return finish()
      }

      // Overtime: continue only while answers are correct
      if (lastCorrect && hasMore) return next()
      finish()
    }, FEEDBACK_MS)
    return () => clearTimeout(t)
  }, [answered, intro, index, questions.length, mainCount, overtime, lastCorrect, rivalScores, score, correctCount, onFinish])

  // ⚡ After the "scores are tied" screen, start the first extra question
  useEffect(() => {
    if (!intro) return
    const t = setTimeout(() => {
      setIntro(false)
      setIndex(index + 1)
      setPicked(null)
      setTimeLeft(SECONDS_PER_QUESTION)
    }, OVERTIME_INTRO_MS)
    return () => clearTimeout(t)
  }, [intro, index])

  function handleAnswer(optionIndex) {
    if (answered) return
    const isCorrect = optionIndex === current.answer
    const points = isCorrect
      ? 500 + Math.round(500 * (timeLeft / SECONDS_PER_QUESTION))
      : 0
    setPicked(optionIndex)
    setLastCorrect(isCorrect)
    setScore((s) => s + points)
    if (isCorrect) setCorrectCount((c) => c + 1)
  }

  function optionClass(i) {
    if (!answered) return 'option'
    if (i === picked) return 'option selected'
    return 'option faded'
  }

  if (intro) {
    return (
      <div className="overtime-intro">
        <div className="overtime-icon">⚡</div>
        <h1>{T.overtimeTitle}</h1>
        <p>{T.overtimeText}</p>
      </div>
    )
  }

  const percentLeft = (timeLeft / SECONDS_PER_QUESTION) * 100
  const barColor = timeLeft > 10 ? '#22c55e' : timeLeft > 5 ? '#f5b301' : '#ef4444'

  return (
    <div className="quiz">
      <div className="quiz-top">
        <span>{subject.icon} {subject.name}</span>
        <span className={overtime ? 'overtime-label' : ''}>
          {overtime
            ? T.overtimeCounter(index + 1 - mainCount)
            : T.questionOf(index + 1, mainCount)}
        </span>
      </div>

      <div className="timer">
        <div
          className="timer-fill"
          style={{ width: `${percentLeft}%`, background: barColor }}
        />
        <span className="timer-text">{Math.ceil(timeLeft)} {T.seconds}</span>
      </div>

      <h1 className="question">{current.question}</h1>

      <div className="options">
        {current.options.map((option, i) => (
          <button
            key={i}
            className={optionClass(i)}
            onClick={() => handleAnswer(i)}
            disabled={answered}
          >
            <span className="option-letter">{LETTERS[i]}</span>
            <span>{option}</span>
          </button>
        ))}
      </div>

      <div className="feedback">
        {answered && (picked === -1 ? T.timeUp : T.answerAccepted)}
      </div>
    </div>
  )
}

export default Quiz