const STORAGE_KEY = 'university-quiz-scores'

// Read all saved scores from the device
export function loadScores() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// Save one finished round and return it (with its id)
export function saveScore(data) {
  const entry = {
    ...data,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    date: Date.now(),
  }
  const scores = loadScores()
  scores.push(entry)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores))
  } catch {
    // storage full or blocked — the game still works, it just won't remember
  }
  return entry
}

// Top 3 for one subject — each person counted once, with their best score
export function getTopThree(subjectId) {
  const best = new Map()
  for (const s of loadScores()) {
    if (s.subjectId !== subjectId) continue
    const key = `${s.name.toLowerCase()}|${s.course.toLowerCase()}|${s.role}`
    const prev = best.get(key)
    if (!prev || s.score > prev.score) best.set(key, s)
  }
  return [...best.values()]
    .sort((a, b) => b.score - a.score || a.date - b.date) // tie → earlier wins
    .slice(0, 3)
}

// Wipe everything (we'll hook this to an admin button later)
export function clearScores() {
  localStorage.removeItem(STORAGE_KEY)
}