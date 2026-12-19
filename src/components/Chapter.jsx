import React from 'react'
import Reveal from './Reveal.jsx'
import {
  IntroScene, JulyScene, AugustScene, WinterbaneScene, DifferentScene,
  FaithScene, ReturnScene, DistanceScene, EndingScene,
} from './Scenes.jsx'

const SCENES = {
  intro: IntroScene,
  july: JulyScene,
  august: AugustScene,
  winterbane: WinterbaneScene,
  different: DifferentScene,
  faith: FaithScene,
  return: ReturnScene,
  distance: DistanceScene,
  ending: EndingScene,
}

export default function Chapter({ chapter: c, index, isLast, onBegin, onReplay, onListen, listening, canListen }) {
  const Scene = SCENES[c.id]

  if (c.id === 'intro') {
    return (
      <section id="intro" className={`chapter mood-${c.mood} title-screen`} data-chapter={index} aria-label="Title">
        <div className="scene-sticky"><Scene /></div>
        <div className="title-content">
          <Reveal as="p" className="eyebrow">An interactive story</Reveal>
          <Reveal as="h1" className="main-title" delay={150}>
            When I<br />Stopped<br />Looking
          </Reveal>
          <Reveal as="p" className="subtitle" delay={350}>A Story of Faith, Love &amp; Insha&rsquo;Allah.</Reveal>
          <Reveal delay={550}>
            <button type="button" className="btn-begin" onClick={onBegin}>BEGIN THE STORY</button>
          </Reveal>
        </div>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </section>
    )
  }

  const isEnding = c.id === 'ending'

  return (
    <section id={c.id} className={`chapter mood-${c.mood} ch-${c.id}`} data-chapter={index} aria-labelledby={`${c.id}-title`}>
      <div className="scene-sticky"><Scene /></div>

      <div className="story">
        <header className="chapter-head">
          {c.kicker && <Reveal as="p" className="kicker">{c.kicker}</Reveal>}
          <Reveal as="h2" id={`${c.id}-title`} className="chapter-title" delay={120}>{c.title}</Reveal>
          {canListen && !isEnding && (
            <Reveal delay={240}>
              <button type="button" className={`btn-listen ${listening ? 'on' : ''}`} onClick={onListen} aria-pressed={listening}>
                <span className="ico" aria-hidden="true">{listening ? '■' : '▶'}</span>
                {listening ? 'Stop narration' : 'Listen to this chapter'}
              </button>
            </Reveal>
          )}
        </header>

        <div className="lines">
          {c.narration.map((line, i) => {
            const isWord = c.id === 'distance' && i === c.narration.length - 1
            return (
              <Reveal as="p" key={i} className={`line ${isWord ? 'line-word' : ''}`}>
                {line}
              </Reveal>
            )
          })}

          {c.dialogue && (
            <div className="dialogue" role="group" aria-label="The first conversation">
              {c.dialogue.map((d, i) => (
                <Reveal key={i} className={`bubble ${d.who === 'Youmna' ? 'right' : 'left'}`}>
                  <span className="who">{d.who}</span>
                  <span className="say">&ldquo;{d.line}&rdquo;</span>
                </Reveal>
              ))}
            </div>
          )}

          {c.after && <Reveal as="p" className="line caption">{c.after}</Reveal>}
          {c.note && <Reveal as="p" className="line caption">{c.note}</Reveal>}

          {c.practices && (
            <Reveal as="ul" className="practices" aria-label="Returning to">
              {c.practices.map((p) => <li key={p}>{p}</li>)}
            </Reveal>
          )}

          {isEnding && (
            <div className="finale">
              <Reveal as="p" className="insha">IN SHA ALLAH.</Reveal>
              <Reveal as="p" className="tbc" delay={500}>TO BE CONTINUED...</Reveal>
              <Reveal delay={800}>
                <button type="button" className="btn-begin ghost" onClick={onReplay}>REPLAY THE STORY</button>
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
