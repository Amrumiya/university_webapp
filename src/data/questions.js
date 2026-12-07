// ===== Game settings (change these anytime) =====
export const IDLE_SECONDS = 60      // go back to start after this long with no touches
export const ADMIN_PIN = '2026'     // PIN for the hidden admin panel — change it!

export const QUESTIONS_PER_ROUND = 25
export const SECONDS_PER_QUESTION = 25

// ===== Subjects & questions =====
// "answer" is the position of the correct option: 0 = A, 1 = B, 2 = C, 3 = D
export const SUBJECTS = [
  {
    id: 'math',
    name: 'Mathematics',
    icon: '📐',
    color: '#3b82f6',
    questions: [
      { question: 'What is 7 × 8?', options: ['54', '56', '64', '48'], answer: 1 },
      { question: 'What is the square root of 144?', options: ['12', '14', '11', '16'], answer: 0 },
      { question: 'What is 15% of 200?', options: ['15', '20', '30', '35'], answer: 2 },
    ],
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: '⚛️',
    color: '#8b5cf6',
    questions: [
      { question: 'What is the SI unit of force?', options: ['Joule', 'Watt', 'Newton', 'Pascal'], answer: 2 },
      { question: 'Roughly how fast does light travel?', options: ['300,000 km/s', '150,000 km/s', '30,000 km/s', '3,000,000 km/s'], answer: 0 },
      { question: 'Which particle has a negative charge?', options: ['Proton', 'Neutron', 'Electron', 'Photon'], answer: 2 },
    ],
  },
  {
    id: 'programming',
    name: 'Programming',
    icon: '💻',
    color: '#10b981',
    questions: [
      { question: 'What does HTML stand for?', options: ['HyperText Markup Language', 'High Tech Modern Language', 'HyperTransfer Markup Language', 'Home Tool Markup Language'], answer: 0 },
      { question: 'Which of these is NOT a programming language?', options: ['Python', 'Java', 'Photoshop', 'C++'], answer: 2 },
      { question: 'In most languages, what index does the first array element have?', options: ['1', '0', '-1', 'It depends on the size'], answer: 1 },
    ],
  },
  {
    id: 'english',
    name: 'English',
    icon: '📖',
    color: '#f59e0b',
    questions: [
      { question: 'What is the past tense of "go"?', options: ['goed', 'gone', 'went', 'going'], answer: 2 },
      { question: 'Which word means the same as "happy"?', options: ['sad', 'joyful', 'angry', 'tired'], answer: 1 },
      { question: 'Which of these is a plural noun?', options: ['child', 'mouse', 'geese', 'tooth'], answer: 2 },
    ],
  },
]