# When I Stopped Looking

*A Story of Faith, Love & Insha'Allah.* — an interactive cinematic story website (React + Vite, plain CSS).

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev        # opens a local preview (usually http://localhost:5173)
```

## Publish it online (free options)

```bash
npm run build      # creates the finished site in the "dist" folder
```

Upload the **contents of `dist/`** to any static host:

- **Netlify** — go to app.netlify.com/drop and drag the `dist` folder onto the page. Done.
- **Cloudflare Pages / Vercel** — connect the project, build command `npm run build`, output folder `dist`.
- **GitHub Pages** — push the project to GitHub, then publish the `dist` folder (for example with the `gh-pages` package).

The site uses relative paths (`base: './'`), so it works from a sub-folder too.

## Where things are

| What | Where |
|---|---|
| Story text, chapter order, music mood per chapter | `src/data/chapters.js` |
| The scenes (one illustrated scene per chapter) | `src/components/Scenes.jsx` |
| Colours, layout, character placement, colour grading | `src/styles.css` |
| Background music (generated live, no files needed) | `src/audio/ambient.js` |
| Narration | `src/audio/narrator.js` |
| Original character images | `public/characters/` |

## Characters

`public/characters/youmna.jpg` and `abdurrahman-original.jpg` are your original images, untouched.
The website uses the same images with their plain backgrounds removed
(`youmna-cutout.webp`, `abdurrahman.webp`) so they can stand inside each scene.
Faces, hair, skin tones and styles are not redrawn; each scene only colour-grades them.

## Narration voice

By default the browser's built-in text-to-speech reads each chapter, choosing a female English voice
when the device has one (quality varies by device; Chrome/Edge/Safari on modern phones are good).

To use a real recorded or AI-generated voice instead, drop MP3 files in
`public/audio/narration/` named after the chapter ids:

`july.mp3`, `august.mp3`, `winterbane.mp3`, `different.mp3`, `faith.mp3`, `return.mp3`, `distance.mp3`, `ending.mp3`

If a file exists it is used automatically; otherwise the browser voice is used.

## Audio rules

Nothing plays on its own. Music and narration start only when the visitor presses the
Music or Narration buttons (or "Listen to this chapter").
