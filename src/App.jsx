import React, { useCallback, useEffect, useRef, useState } from 'react'
import { chapters } from './data/chapters.js'
import { Ambient } from './audio/ambient.js'
import { Narrator } from './audio/narrator.js'
import Chapter from './components/Chapter.jsx'
import Controls from './components/Controls.jsx'
import Navigation from './components/Navigation.jsx'

export default function App() {
  const [active, setActive] = useState(0)
  const [music, setMusic] = useState(false)
  const [autoNarrate, setAutoNarrate] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  const ambient = useRef(null)
  const narrator = useRef(null)
  const activeRef = useRef(0)
  const autoRef = useRef(false)

  // audio engines (created once; nothing plays until the visitor asks)
  useEffect(() => {
    ambient.current = new Ambient()
    narrator.current = new Narrator({
      onStart: () => { setSpeaking(true); ambient.current && ambient.current.duck(true) },
      onEnd: () => { setSpeaking(false); ambient.current && ambient.current.duck(false) },
    })
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices() // warm up the voice list
    return () => { narrator.current && narrator.current.stop(); ambient.current && ambient.current.stop() }
  }, [])

  // which chapter is on screen
  useEffect(() => {
    const els = document.querySelectorAll('[data-chapter]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number(e.target.getAttribute('data-chapter'))
            activeRef.current = i
            setActive(i)
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // music follows the chapter's mood
  useEffect(() => {
    ambient.current && ambient.current.setMood(chapters[active].mood)
  }, [active])

  // auto narration: speak each chapter as it comes into view
  useEffect(() => {
    autoRef.current = autoNarrate
    if (!narrator.current) return
    if (!autoNarrate) { narrator.current.stop(); return }
    const c = chapters[active]
    if (c.narration.length) narrator.current.play(c.id, narrationFor(c))
    else narrator.current.stop()
  }, [active, autoNarrate])

  // scroll progress bar + parallax (camera drift through each scene)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const tick = () => {
      raf = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
      if (reduce) return
      const vh = window.innerHeight
      document.querySelectorAll('.chapter').forEach((sec) => {
        const r = sec.getBoundingClientRect()
        if (r.bottom < -vh || r.top > vh * 2) return
        const span = Math.max(r.height - vh, 1)
        const p = Math.min(1, Math.max(0, -r.top / span)) - 0.5 // -0.5 .. 0.5
        sec.querySelectorAll('.layer').forEach((layer) => {
          const d = Number(layer.dataset.depth || 0)
          layer.style.transform = `translate3d(0, ${(-p * d * 260).toFixed(1)}px, 0) scale(${(1 + d * 0.12 * (p + 0.5)).toFixed(4)})`
        })
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  const goTo = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    setMenuOpen(false)
  }, [])

  const toggleMusic = async () => {
    if (music) {
      ambient.current.stop()
      setMusic(false)
    } else {
      const ok = await ambient.current.start(chapters[activeRef.current].mood)
      setMusic(ok)
    }
  }

  const toggleAuto = () => setAutoNarrate((v) => !v)

  const listen = (i) => {
    const c = chapters[i]
    if (speaking) { narrator.current.stop(); return }
    narrator.current.play(c.id, narrationFor(c))
  }

  const begin = () => goTo('july')

  const replay = () => {
    narrator.current && narrator.current.stop()
    setAutoNarrate(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const hasSpeech = 'speechSynthesis' in window

  return (
    <div className="app">
      <a className="skip" href="#july" onClick={(e) => { e.preventDefault(); goTo('july') }}>Skip to the story</a>
      <div className="progress" role="progressbar" aria-label="Story progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <Navigation chapters={chapters} active={active} onGo={goTo} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Controls
        music={music}
        onMusic={toggleMusic}
        autoNarrate={autoNarrate}
        onAuto={toggleAuto}
        hasSpeech={hasSpeech}
        onMenu={() => setMenuOpen((v) => !v)}
        menuOpen={menuOpen}
        mood={chapters[active].mood}
      />

      <main>
        {chapters.map((c, i) => (
          <Chapter
            key={c.id}
            chapter={c}
            index={i}
            isLast={i === chapters.length - 1}
            onBegin={begin}
            onReplay={replay}
            onListen={() => listen(i)}
            listening={speaking && active === i}
            canListen={hasSpeech}
          />
        ))}
      </main>
    </div>
  )
}

function narrationFor(c) {
  // spoken text for a chapter (dialogue is read after the narration, in the same voice)
  const lines = [...c.narration]
  if (c.id === 'ending') lines.push('In sha Allah.')
  return lines
}
