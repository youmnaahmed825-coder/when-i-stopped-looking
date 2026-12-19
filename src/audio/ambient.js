// Generative cinematic ambient music (Web Audio API). No audio files needed.
// Each mood is a slow chord pad; moving between chapters crossfades smoothly.
// Nothing plays until the visitor presses the music button (browsers require this too).

const N = (m) => 440 * Math.pow(2, (m - 69) / 12)

const MOODS = {
  golden:    { notes: [50, 57, 62, 66, 69], cutoff: 1400, gain: 0.9 }, // D major add9, hopeful
  cold:      { notes: [45, 52, 55, 59, 64], cutoff: 700,  gain: 0.8 }, // A minor 9, hollow
  winter:    { notes: [43, 50, 55, 58, 65], cutoff: 1800, gain: 0.7 }, // G minor, magical
  meeting:   { notes: [48, 55, 60, 64, 67], cutoff: 1500, gain: 0.8 }, // C major 7, curious
  warm:      { notes: [53, 60, 64, 67, 72], cutoff: 1700, gain: 0.85 }, // F major 7
  spiritual: { notes: [50, 57, 62, 65, 69], cutoff: 1100, gain: 0.8 }, // D minor, calm
  dusk:      { notes: [46, 53, 58, 62, 65], cutoff: 1300, gain: 0.8 }, // Bb major, longing
  sunset:    { notes: [48, 55, 60, 64, 71], cutoff: 2000, gain: 0.95 }, // C major add9, open
}

export class Ambient {
  constructor() {
    this.ctx = null
    this.master = null
    this.current = null
    this.mood = null
    this.enabled = false
  }

  _init() {
    if (this.ctx) return
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    this.ctx = new AC()
    this.master = this.ctx.createGain()
    this.master.gain.value = 0
    this.master.connect(this.ctx.destination)
  }

  _makeVoice(mood) {
    const { ctx } = this
    const cfg = MOODS[mood] || MOODS.golden
    const out = ctx.createGain()
    out.gain.value = 0
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = cfg.cutoff
    filter.Q.value = 0.6
    filter.connect(out)
    out.connect(this.master)

    const oscs = []
    cfg.notes.forEach((note, i) => {
      ;['sine', 'triangle'].forEach((type, k) => {
        const o = ctx.createOscillator()
        o.type = type
        o.frequency.value = N(note)
        o.detune.value = (i % 2 ? 1 : -1) * (4 + k * 3)
        const g = ctx.createGain()
        g.gain.value = (k === 0 ? 0.07 : 0.025) / (1 + i * 0.15) * cfg.gain
        // slow breathing on each voice
        const lfo = ctx.createOscillator()
        const lfoG = ctx.createGain()
        lfo.frequency.value = 0.05 + i * 0.013
        lfoG.gain.value = g.gain.value * 0.5
        lfo.connect(lfoG)
        lfoG.connect(g.gain)
        o.connect(g)
        g.connect(filter)
        o.start()
        lfo.start()
        oscs.push(o, lfo)
      })
    })
    return { out, oscs }
  }

  setMood(mood) {
    this.mood = mood
    if (!this.enabled || !this.ctx) return
    if (this.current && this.current.mood === mood) return
    const t = this.ctx.currentTime
    const old = this.current
    if (old) {
      old.voice.out.gain.cancelScheduledValues(t)
      old.voice.out.gain.setValueAtTime(old.voice.out.gain.value, t)
      old.voice.out.gain.linearRampToValueAtTime(0, t + 3.5)
      setTimeout(() => old.voice.oscs.forEach((o) => { try { o.stop() } catch (e) { /* already stopped */ } }), 4000)
    }
    const voice = this._makeVoice(mood)
    voice.out.gain.linearRampToValueAtTime(1, t + 3.5)
    this.current = { mood, voice }
  }

  async start(mood) {
    this._init()
    if (!this.ctx) return false
    if (this.ctx.state === 'suspended') await this.ctx.resume()
    this.enabled = true
    const t = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(t)
    this.master.gain.setValueAtTime(this.master.gain.value, t)
    this.master.gain.linearRampToValueAtTime(0.5, t + 2)
    this.setMood(mood || this.mood || 'golden')
    return true
  }

  stop() {
    if (!this.ctx) return
    this.enabled = false
    const t = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(t)
    this.master.gain.setValueAtTime(this.master.gain.value, t)
    this.master.gain.linearRampToValueAtTime(0, t + 1.5)
    const old = this.current
    this.current = null
    if (old) setTimeout(() => old.voice.oscs.forEach((o) => { try { o.stop() } catch (e) { /* already stopped */ } }), 1800)
  }

  // Lower the music while narration is speaking
  duck(on) {
    if (!this.ctx || !this.enabled) return
    const t = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(t)
    this.master.gain.setValueAtTime(this.master.gain.value, t)
    this.master.gain.linearRampToValueAtTime(on ? 0.2 : 0.5, t + 0.8)
  }
}
