import React from 'react'

const base = import.meta.env.BASE_URL

// The two original character images. Their faces, hair, skin tones and styling are untouched;
// the plain/bokeh backdrops were removed so they can stand inside each scene, and each scene
// colour-grades them with CSS (see styles.css, ".grade-*").
// Originals are kept in public/characters/ (youmna.jpg, abdurrahman-original.jpg).

export function Youmna({ className = '', style, grade = '', priority = false, silhouette = false }) {
  return (
    <img
      className={`char youmna ${grade} ${silhouette ? 'silhouette' : ''} ${className}`}
      style={style}
      src={`${base}characters/youmna-cutout.webp`}
      alt={silhouette ? 'Youmna, seen from a distance' : 'Youmna'}
      width="620"
      height="998"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  )
}

export function Abdurrahman({ className = '', style, grade = '', priority = false, silhouette = false }) {
  return (
    <img
      className={`char abd ${grade} ${silhouette ? 'silhouette' : ''} ${className}`}
      style={style}
      src={`${base}characters/abdurrahman.webp`}
      alt={silhouette ? 'Abdurrahman, seen from a distance' : 'Abdurrahman'}
      width="277"
      height="940"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
    />
  )
}
