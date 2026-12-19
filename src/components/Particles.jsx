import React, { useMemo } from 'react'

// Deterministic pseudo-random so SSR/StrictMode renders match
function rng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function Rain({ count = 70, seed = 7 }) {
  const drops = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: count }, (_, i) => ({
      key: i,
      left: r() * 100,
      delay: -r() * 2,
      dur: 0.7 + r() * 0.7,
      h: 40 + r() * 70,
      o: 0.15 + r() * 0.35,
    }))
  }, [count, seed])
  return (
    <div className="particles rain" aria-hidden="true">
      {drops.map((d) => (
        <span
          key={d.key}
          style={{
            left: `${d.left}%`,
            height: `${d.h}px`,
            opacity: d.o,
            animationDuration: `${d.dur}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export function Snow({ count = 60, seed = 11 }) {
  const flakes = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: count }, (_, i) => ({
      key: i,
      left: r() * 100,
      size: 2 + r() * 4,
      delay: -r() * 14,
      dur: 8 + r() * 10,
      drift: (r() - 0.5) * 80,
      o: 0.3 + r() * 0.6,
    }))
  }, [count, seed])
  return (
    <div className="particles snow" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.key}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.o,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

export function Dust({ count = 24, seed = 3 }) {
  const motes = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: count }, (_, i) => ({
      key: i,
      left: r() * 100,
      top: r() * 100,
      size: 2 + r() * 3,
      delay: -r() * 20,
      dur: 14 + r() * 16,
    }))
  }, [count, seed])
  return (
    <div className="particles dust" aria-hidden="true">
      {motes.map((m) => (
        <span
          key={m.key}
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: m.size,
            height: m.size,
            animationDuration: `${m.dur}s`,
            animationDelay: `${m.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
