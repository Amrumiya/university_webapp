import { MATH_TJ, MATH_RU, MATH_EN } from './math'
import { BIOLOGY_TJ, BIOLOGY_RU, BIOLOGY_EN } from './biology'
import { ECOLOGY_TJ, ECOLOGY_RU, ECOLOGY_EN } from './ecology'
import { INFORMATICS_TJ, INFORMATICS_RU, INFORMATICS_EN } from './informatics'

// ===== Game settings (change these anytime) =====
export const QUESTIONS_PER_ROUND = 10
export const SECONDS_PER_QUESTION = 25
export const IDLE_SECONDS = 60     // go back to start after this long with no touches
export const ADMIN_PIN = '2026'    // PIN for the admin panel

// ===== Question languages =====
export const LANGUAGES = [
  { id: 'tj', label: 'Тоҷикӣ', flag: '🇹🇯' },
  { id: 'ru', label: 'Русский', flag: '🇷🇺' },
  { id: 'en', label: 'English', flag: '🇬🇧' },
]

// ===== Subjects =====
export const SUBJECTS = [
  {
    id: 'math',
    name: 'Математика',
    icon: '📐',
    color: '#3b82f6',
    questions: { tj: MATH_TJ, ru: MATH_RU, en: MATH_EN },
  },
  {
    id: 'biology',
    name: 'Биология',
    icon: '🧬',
    color: '#e11d48',
    questions: { tj: BIOLOGY_TJ, ru: BIOLOGY_RU, en: BIOLOGY_EN },
  },
  {
    id: 'ecology',
    name: 'Экология',
    icon: '🌿',
    color: '#16a34a',
    questions: { tj: ECOLOGY_TJ, ru: ECOLOGY_RU, en: ECOLOGY_EN },
  },
  {
    id: 'informatics',
    name: 'Информатика',
    icon: '💻',
    color: '#8b5cf6',
    questions: { tj: INFORMATICS_TJ, ru: INFORMATICS_RU, en: INFORMATICS_EN },
  },
]