import React, { useEffect } from 'react'

export default function Navigation({ chapters, active, onGo, open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      {/* progress dots */}
      <nav className="dots" aria-label="Chapters">
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                className={i === active ? 'current' : i < active ? 'past' : ''}
                onClick={() => onGo(c.id)}
                aria-label={`${c.nav}${i === active ? ' (current chapter)' : ''}`}
                aria-current={i === active ? 'true' : undefined}
              >
                <span className="tip">{c.nav}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {/* chapter menu */}
      <div id="chapter-menu" className={`menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="menu-backdrop" onClick={onClose} />
        <div className="menu-panel" role="dialog" aria-label="Chapter navigation">
          <p className="menu-title">When I Stopped Looking</p>
          <ol>
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button type="button" tabIndex={open ? 0 : -1} className={i === active ? 'current' : ''} onClick={() => onGo(c.id)}>
                  <span className="num">{i === 0 ? '—' : String(i).padStart(2, '0')}</span>
                  <span>{c.id === 'intro' ? 'Title' : c.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" tabIndex={open ? 0 : -1} className="menu-close" onClick={onClose}>Close</button>
        </div>
      </div>
    </>
  )
}
