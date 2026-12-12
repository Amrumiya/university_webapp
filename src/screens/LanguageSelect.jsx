import { LANGUAGES } from '../data/questions'
import { T } from '../texts'

function LanguageSelect({ subject, onPick, onBack }) {
  return (
    <div className="languages">
      <p className="languages-subject">{subject.icon} {subject.name}</p>
      <h1>{T.pickLanguage}</h1>

      <div className="language-list">
        {LANGUAGES.map((lang) => {
          const count = subject.questions[lang.id]?.length ?? 0
          return (
            <button
              key={lang.id}
              className="language-card"
              disabled={count === 0}
              onClick={() => onPick(lang.id)}
            >
              <span className="language-flag">{lang.flag}</span>
              <span className="language-name">{lang.label}</span>
              {count === 0 && <span className="language-empty">{T.noQuestions}</span>}
            </button>
          )
        })}
      </div>

      <button className="secondary" onClick={onBack}>
        ← {T.back}
      </button>
    </div>
  )
}

export default LanguageSelect