import musicUrl from './assets/audio/quiz-music.ogg'
import tickUrl from './assets/audio/tick.ogg'
import tockUrl from './assets/audio/tock.ogg'

const MUTE_KEY = 'university-quiz-muted'
const MUSIC_VOLUME = 0.35 // background music quieter than the ticks
const TICK_VOLUME = 1.0

let music = null
let tick = null
let tock = null

// Load the sounds once, the first time they're needed
function load() {
  if (music) return
  music = new Audio(musicUrl)
  music.loop = true
  music.volume = MUSIC_VOLUME
  tick = new Audio(tickUrl)
  tick.volume = TICK_VOLUME
  tock = new Audio(tockUrl)
  tock.volume = TICK_VOLUME
}

export function isMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function setMuted(muted) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
  } catch {
    // storage blocked: the setting just won't be remembered
  }
  if (muted) stopMusic()
}

export function startMusic() {
  if (isMuted()) return
  load()
  music.currentTime = 0
  music.play().catch(() => {})
}

export function stopMusic() {
  if (music) music.pause()
}

// tick on even seconds, tock on odd ones
export function playTick(secondsLeft) {
  if (isMuted()) return
  load()
  const sound = secondsLeft % 2 === 0 ? tick : tock
  sound.currentTime = 0
  sound.play().catch(() => {})
}