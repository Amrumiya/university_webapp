import { useState, useEffect } from 'react'
import { QUESTIONS_PER_ROUND, SECONDS_PER_QUESTION } from '../data/questions'

const LETTERS = ['A', 'B', 'C', 'D']
const FEEDBACK_MS = 1500 // how long to show right/wrong before the next question

// Mix up the order of a list (Fisher–Yates shuffle)
function shuffle(list) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function Quiz({ subject, onFinish }) {
  // Pick this round's questions once, when the quiz starts
  const [questions] = useState(() =>
    shuffle(subject.questions).slice(0, QUESTIONS_PER_ROUND)
  )
  const [index, setIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION)
  const [picked, setPicked] = useState(null) // null = not answered, -1 = time ran out
  const [score, setScore] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [lastPoints, setLastPoints] = useState(0)

  const current = questions[index]
  const answered = picked !== null

  // ⏱ Countdown for the current question
  useEffect(() => {
    if (answered) return
    const deadline = Date.now() + SECONDS_PER_QUESTION * 1000
    const timer = setInterval(() => {
      const left = Math.max(0, (deadline - Date.now()) / 1000)
      setTimeLeft(left)
      if (left === 0) {
        clearInterval(timer)
        setPicked(-1) // time's up
        setLastPoints(0)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [index, answered])

  // ➡️ After answering, wait a moment, then go to the next question or finish
  useEffect(() => {
    if (!answered) return
    const t = setTimeout(() => {
      if (index + 1 < questions.length) {
        setIndex(index + 1)
        setPicked(null)
        setTimeLeft(SECONDS_PER_QUESTION)
      } else {
        onFinish({ score, correct: correctCount, total: questions.length })
      }
    }, FEEDBACK_MS)
    return () => clearTimeout(t)
  }, [answered, index, questions.length, score, correctCount, onFinish])

  function handleAnswer(optionIndex) {
    if (answered) return
    const isCorrect = optionIndex === current.answer
    // 500 for being right + up to 500 more for being fast
    const points = isCorrect
      ? 500 + Math.round(500 * (timeLeft / SECONDS_PER_QUESTION))
      : 0
    setPicked(optionIndex)
    setLastPoints(points)
    setScore((s) => s + points)
    if (isCorrect) setCorrectCount((c) => c + 1)
  }

  function optionClass(i) {
    if (!answered) return 'option'
    if (i === current.answer) return 'option correct'
    if (i === picked) return 'option wrong'
    return 'option faded'
  }

  const percentLeft = (timeLeft / SECONDS_PER_QUESTION) * 100
  const barColor = timeLeft > 10 ? '#22c55e' : timeLeft > 5 ? '#f5b301' : '#ef4444'

  return (
    <div className="quiz">
      <div className="quiz-top">
        <span>{subject.icon} {subject.name}</span>
        <span>Question {index + 1} / {questions.length}</span>
        <span>⭐ {score}</span>
      </div>

      <div className="timer">
        <div
          className="timer-fill"
          style={{ width: `${percentLeft}%`, background: barColor }}
        />
        <span className="timer-text">{Math.ceil(timeLeft)}s</span>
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
        {answered &&
          (picked === -1
            ? "⏰ Time's up!"
            : lastPoints > 0
            ? `✅ Correct! +${lastPoints}`
            : '❌ Wrong answer')}
      </div>
    </div>
  )
}

export default Quiz