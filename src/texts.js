// All on-screen text in one place (Tajik).
// To fix a word or phrase, change it here only.
export const T = {
  // Header
  appName: 'Викторинаи донишгоҳӣ',
  tagline: 'Дониши худро санҷед · Бо вақт мусобиқа кунед',

  // Welcome
  welcomeTitle: 'Худро санҷед!',
  welcomeSubtitle: 'Ба саволҳо ҷавоб диҳед ва ғолиб шавед',
  play: 'Оғоз',
  seeWinners: 'Ғолибон',

  // Registration
  registerTitle: 'Кӣ бозӣ мекунад?',
  fullName: 'Ному насаб',
  fullNamePlaceholder: 'масалан, Фарзона Раҳимова',
  course: 'Ихтисос',
  coursePlaceholder: 'масалан, Информатика',
  whoAreYou: 'Шумо кистед?',
  student: 'Донишҷӯ',
  teacher: 'Омӯзгор',
  yearOfStudy: 'Курс',
  continue: 'Идома',

  // Subjects
  pickSubject: (name) => `Салом, ${name}! Фанро интихоб кунед`,
  questionsCount: (n) => `${n} савол`,

  // Quiz
  questionOf: (i, n) => `Саволи ${i} / ${n}`,
  seconds: 'с',
  timeUp: '⏰ Вақт тамом шуд!',
  correct: (points) => `✅ Дуруст! +${points}`,
  wrong: '❌ Ҷавоби нодуруст',

  // Results
  wellDone: (name) => `🎉 Офарин, ${name}!`,
  points: 'хол',
  correctOf: (c, t) => `${c} / ${t} ҷавоби дуруст`,
  madeTop3: 'Шумо ба се ҷои аввал ворид шудед! 🏆',
  top3In: (subject) => `Се ҷои аввал: ${subject}`,
  allWinners: 'Ҳамаи ғолибон',
  nextPlayer: 'Бозингари навбатӣ',

  // Top 3 list
  noScores: 'Ҳоло натиҷа нест — аввалин шавед!',
  teacherLine: (course) => `Омӯзгор · ${course}`,
  studentLine: (course, year) => `${course} · курси ${year}`,

  // Winners screen
  winnersTitle: '🏆 Ғолибон аз рӯи фанҳо',
  back: 'Бозгашт',

  // Admin
  admin: '⚙️ Идоракунӣ',
  unlock: 'Кушодан',
  wrongPin: 'PIN нодуруст аст',
  savedRounds: (n) => `Даврҳои сабтшуда: ${n}`,
  deleteAll: '🗑 Нест кардани ҳамаи натиҷаҳо',
  confirmDelete: 'Инро баргардонидан ғайриимкон аст. Шумо боварӣ доред?',
  cancel: 'Бекор кардан',
  yesDelete: 'Ҳа, нест кунед',
  deleted: 'Ҳамаи натиҷаҳо нест карда шуданд ✅',
  close: 'Пӯшидан',
    answerAccepted: '✔ Ҷавоб қабул шуд',
      overtimeTitle: 'Холҳо баробар!',
  overtimeText: 'Бозии иловагӣ: то хатои аввал ҷавоб диҳед',
  overtimeCounter: (n) => `⚡ Саволи иловагӣ ${n}`,
    soundOn: '🔊 Садо: фаъол',
  soundOff: '🔇 Садо: хомӯш',
    pickLanguage: 'Забони саволҳоро интихоб кунед',
  noQuestions: 'Ҳоло савол нест',
}