import React from 'react'

const MOOD_LABEL = {
  golden: 'Golden hour', cold: 'Cold rain', winter: 'Winter magic', meeting: 'A first hello',
  warm: 'Warm light', spiritual: 'Quiet reflection', dusk: 'Distance', sunset: 'Sunset',
}

export default function Controls({ music, onMusic, autoNarrate, onAuto, hasSpeech, onMenu, menuOpen, mood }) {
  return (
    <div className="controls" role="toolbar" aria-label="Story controls">
      <button type="button" className={`ctl ${music ? 'on' : ''}`} onClick={onMusic} aria-pressed={music} title="Background music">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l11-2v13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6.5" cy="18" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="17.5" cy="16" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        <span className="lbl">Music {music ? 'on' : 'off'}</span>
        {music && <small className="mood">{MOOD_LABEL[mood]}</small>}
      </button>
      {hasSpeech && (
        <button type="button" className={`ctl ${autoNarrate ? 'on' : ''}`} onClick={onAuto} aria-pressed={autoNarrate} title="Read each chapter aloud as you scroll">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          <span className="lbl">Narration {autoNarrate ? 'on' : 'off'}</span>
        </button>
      )}
      <button type="button" className="ctl" onClick={onMenu} aria-expanded={menuOpen} aria-controls="chapter-menu" title="Chapters">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        <span className="lbl">Chapters</span>
      </button>
    </div>
  )
}
