// Narration: uses a recorded file (public/audio/narration/<id>.mp3) if one exists,
// otherwise the browser's built-in text-to-speech, preferring a warm female English voice.

const base = import.meta.env.BASE_URL

const FEMALE_HINTS = [
  'aria', 'jenny', 'samantha', 'serena', 'susan', 'zira', 'hazel', 'libby', 'sonia',
  'karen', 'moira', 'tessa', 'fiona', 'victoria', 'allison', 'ava', 'female',
]

function pickVoice() {
  if (!('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang))
  if (!voices.length) return null
  const score = (v) => {
    const n = v.name.toLowerCase()
    let s = 0
    if (FEMALE_HINTS.some((h) => n.includes(h))) s += 5
    if (/natural|neural|online|premium|enhanced/.test(n)) s += 3
    if (/google uk english female/.test(n)) s += 2
    if (/male/.test(n) && !/female/.test(n)) s -= 6
    if (/^en-(us|gb)/i.test(v.lang)) s += 1
    return s
  }
  return voices.sort((a, b) => score(b) - score(a))[0]
}

async function recordedUrl(id) {
  try {
    const url = `${base}audio/narration/${id}.mp3`
    const r = await fetch(url, { method: 'HEAD' })
    const type = r.headers.get('content-type') || ''
    // dev servers return index.html for missing files, so check the type
    return r.ok && type.startsWith('audio') ? url : null
  } catch {
    return null
  }
}

export class Narrator {
  constructor({ onStart, onEnd }) {
    this.onStart = onStart
    this.onEnd = onEnd
    this.audio = null
    this.token = 0
    this.speaking = false
    this.supported = 'speechSynthesis' in window
  }

  get isSpeaking() {
    return this.speaking
  }

  stop() {
    this.token++
    if (this.audio) { this.audio.pause(); this.audio = null }
    if (this.supported) window.speechSynthesis.cancel()
    if (this.speaking) { this.speaking = false; this.onEnd && this.onEnd() }
  }

  async play(id, lines) {
    this.stop()
    const my = ++this.token
    if (!lines || !lines.length) return
    const file = await recordedUrl(id)
    if (my !== this.token) return
    this.speaking = true
    this.onStart && this.onStart()
    const done = () => {
      if (my !== this.token) return
      this.speaking = false
      this.onEnd && this.onEnd()
    }
    if (file) {
      const a = new Audio(file)
      this.audio = a
      a.onended = done
      a.onerror = done
      a.play().catch(done)
      return
    }
    if (!this.supported) return done()
    const synth = window.speechSynthesis
    const voice = pickVoice()
    let i = 0
    const next = () => {
      if (my !== this.token) return
      if (i >= lines.length) return done()
      const u = new SpeechSynthesisUtterance(lines[i++])
      if (voice) { u.voice = voice; u.lang = voice.lang } else { u.lang = 'en-US' }
      u.rate = 0.86
      u.pitch = 1.02
      u.onend = () => setTimeout(next, 650)
      u.onerror = done
      synth.speak(u)
    }
    next()
  }
}
