import React from 'react'
import { Youmna, Abdurrahman } from './Characters.jsx'
import { Rain, Snow, Dust } from './Particles.jsx'

// Each scene is built from layered SVG/CSS (backdrop, midground, characters, light, particles).
// Layers carry data-depth so the parallax hook can move them at different speeds.

const L = ({ depth = 0, className = '', children, style }) => (
  <div className={`layer ${className}`} data-depth={depth} style={style}>
    {children}
  </div>
)

/* ------------------------------ INTRO ------------------------------ */
export function IntroScene() {
  return (
    <div className="scene scene-intro">
      <L depth={0.05} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="introSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1b2a4a" />
              <stop offset="0.55" stopColor="#7a5a6a" />
              <stop offset="1" stopColor="#e9a65a" />
            </linearGradient>
            <radialGradient id="introSun" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.95" />
              <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#introSky)" />
          <circle cx="600" cy="560" r="300" fill="url(#introSun)" />
          <path d="M0 640 Q300 580 600 630 T1200 600 V800 H0Z" fill="#2a2338" opacity="0.8" />
        </svg>
      </L>
      <L depth={0.12} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 700 Q250 640 520 690 T1200 650 V800 H0Z" fill="#17131f" />
        </svg>
      </L>
      <L depth={0.2} className="chars intro-chars">
        <Abdurrahman priority className="intro-abd" grade="grade-golden" />
        <Youmna priority className="intro-you" grade="grade-golden" />
      </L>
      <Dust count={22} />
      <div className="vignette" />
    </div>
  )
}

/* ------------------------------ JULY ------------------------------- */
export function JulyScene() {
  return (
    <div className="scene scene-july">
      <L depth={0.04} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="julyWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d1626" />
              <stop offset="1" stopColor="#1a2740" />
            </linearGradient>
            <linearGradient id="julyOutside" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3b4c68" />
              <stop offset="1" stopColor="#1d283c" />
            </linearGradient>
            <filter id="julyBlur"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <rect width="1200" height="800" fill="url(#julyWall)" />
          {/* window */}
          <g transform="translate(110 90)">
            <rect width="460" height="520" rx="6" fill="#0a111d" />
            <rect x="14" y="14" width="432" height="492" fill="url(#julyOutside)" />
            {/* blurred city lights */}
            <g filter="url(#julyBlur)" opacity="0.8">
              <circle cx="90" cy="380" r="16" fill="#8fb4e8" />
              <circle cx="170" cy="410" r="12" fill="#c9d8f2" />
              <circle cx="260" cy="360" r="18" fill="#6f95cf" />
              <circle cx="340" cy="420" r="14" fill="#e8c88f" />
              <circle cx="390" cy="370" r="10" fill="#a6c1ea" />
            </g>
            <rect x="222" y="14" width="10" height="492" fill="#0a111d" />
            <rect x="14" y="250" width="432" height="10" fill="#0a111d" />
            {/* rain streaks on glass */}
            <g stroke="#bcd3f5" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" className="glass-drips">
              <path d="M60 60 V170" /><path d="M130 30 V120" /><path d="M300 80 V240" />
              <path d="M370 40 V150" /><path d="M90 300 V430" /><path d="M280 290 V470" /><path d="M410 310 V400" />
            </g>
            <rect width="460" height="520" rx="6" fill="none" stroke="#2b3c5a" strokeWidth="8" />
          </g>
          {/* bed + lamp silhouettes */}
          <rect x="760" y="520" width="440" height="280" rx="14" fill="#101a2c" />
          <rect x="760" y="470" width="440" height="80" rx="14" fill="#16233a" />
          <rect x="900" y="330" width="6" height="150" fill="#0a111d" />
          <path d="M870 340 L936 340 L924 296 L882 296Z" fill="#2a3a58" />
          <rect x="0" y="690" width="1200" height="110" fill="#0a101b" />
        </svg>
      </L>
      <L depth={0.14} className="chars july-chars">
        <Youmna className="july-you" grade="grade-cold" priority />
      </L>
      <Rain count={80} seed={21} />
      <div className="window-glow" />
      <div className="vignette strong" />
    </div>
  )
}

/* ----------------------------- AUGUST ------------------------------ */
export function AugustScene() {
  return (
    <div className="scene scene-august">
      <L depth={0.04} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="augRoom" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#120c2a" />
              <stop offset="1" stopColor="#1d1442" />
            </linearGradient>
            <linearGradient id="augSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2b2a7a" />
              <stop offset="0.6" stopColor="#6a58c8" />
              <stop offset="1" stopColor="#b9b4ff" />
            </linearGradient>
            <radialGradient id="augGlow" cx="0.5" cy="0.45" r="0.6">
              <stop offset="0" stopColor="#8f7cff" stopOpacity="0.45" />
              <stop offset="1" stopColor="#8f7cff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#augRoom)" />
          <ellipse cx="600" cy="380" rx="620" ry="420" fill="url(#augGlow)" />
          {/* monitor */}
          <g transform="translate(210 110)">
            <rect width="780" height="470" rx="18" fill="#05040f" />
            <clipPath id="augScreen"><rect x="16" y="16" width="748" height="438" rx="8" /></clipPath>
            <g clipPath="url(#augScreen)">
              <rect x="16" y="16" width="748" height="438" fill="url(#augSky)" />
              {/* stars */}
              <g fill="#fff" opacity="0.8">
                <circle cx="80" cy="60" r="1.6" /><circle cx="200" cy="110" r="1.2" /><circle cx="330" cy="50" r="1.8" />
                <circle cx="470" cy="90" r="1.3" /><circle cx="600" cy="55" r="1.7" /><circle cx="700" cy="120" r="1.2" />
              </g>
              {/* far mountains */}
              <path d="M16 330 L130 210 L220 290 L330 180 L450 300 L560 200 L680 290 L764 230 V454 H16Z" fill="#8c86e6" opacity="0.7" />
              {/* snowy castle */}
              <g transform="translate(300 150)" fill="#e9eeff">
                <rect x="40" y="90" width="160" height="150" />
                <rect x="0" y="110" width="50" height="130" />
                <rect x="190" y="110" width="50" height="130" />
                <path d="M0 110 L25 55 L50 110Z" fill="#c9d2ff" />
                <path d="M190 110 L215 55 L240 110Z" fill="#c9d2ff" />
                <path d="M70 90 L120 20 L170 90Z" fill="#d9e0ff" />
                <rect x="108" y="170" width="24" height="70" rx="12" fill="#3a3590" />
                <g fill="#ffe29a"><rect x="62" y="125" width="12" height="18" rx="6" /><rect x="166" y="125" width="12" height="18" rx="6" /></g>
              </g>
              <path d="M16 400 Q200 360 400 390 T764 380 V454 H16Z" fill="#eef1ff" />
              <path d="M16 430 Q250 400 480 425 T764 420 V454 H16Z" fill="#cfd6ff" />
            </g>
            <rect width="780" height="470" rx="18" fill="none" stroke="#2a2260" strokeWidth="6" />
            <rect x="340" y="470" width="100" height="60" fill="#0a0820" />
            <rect x="250" y="525" width="280" height="16" rx="8" fill="#14103a" />
          </g>
          <rect x="0" y="690" width="1200" height="110" fill="#0b0720" />
        </svg>
      </L>
      <L depth={0.12} className="chars august-chars">
        <Youmna className="august-you" grade="grade-violet" />
      </L>
      <Snow count={55} seed={5} />
      <div className="vignette" />
    </div>
  )
}

/* --------------------------- WINTERBANE ---------------------------- */
export function WinterbaneScene() {
  return (
    <div className="scene scene-winterbane">
      <L depth={0.04} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="wbBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#101a3a" />
              <stop offset="1" stopColor="#2a3d6e" />
            </linearGradient>
            <radialGradient id="wbTorch" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffbf62" stopOpacity="0.85" />
              <stop offset="1" stopColor="#ffbf62" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#wbBg)" />
          {/* ice cavern arches */}
          <g fill="none" stroke="#6f8fd0" strokeOpacity="0.5" strokeWidth="3">
            <path d="M120 800 V300 Q120 120 300 120 Q480 120 480 300 V800" />
            <path d="M720 800 V300 Q720 120 900 120 Q1080 120 1080 300 V800" />
            <path d="M300 800 V380 Q300 250 600 250 Q900 250 900 380 V800" />
          </g>
          {/* icicles */}
          <g fill="#cfe0ff" opacity="0.85">
            {Array.from({ length: 18 }, (_, i) => (
              <path key={i} d={`M${i * 70} 0 L${i * 70 + 24} 0 L${i * 70 + 12} ${50 + ((i * 37) % 70)}Z`} />
            ))}
          </g>
          {/* torches */}
          <circle cx="150" cy="430" r="130" fill="url(#wbTorch)" />
          <circle cx="1050" cy="430" r="130" fill="url(#wbTorch)" />
          <g fill="#2a1d14"><rect x="144" y="440" width="12" height="90" /><rect x="1044" y="440" width="12" height="90" /></g>
          <g fill="#ffc86b"><ellipse cx="150" cy="430" rx="12" ry="22" /><ellipse cx="1050" cy="430" rx="12" ry="22" /></g>
          <rect x="0" y="690" width="1200" height="110" fill="#0d1428" />
          <path d="M0 700 Q300 670 600 700 T1200 690 V800 H0Z" fill="#dfe8ff" opacity="0.8" />
        </svg>
      </L>
      <L depth={0.14} className="chars wb-chars">
        <Abdurrahman className="wb-abd" grade="grade-meeting" />
        <Youmna className="wb-you" grade="grade-meeting" />
      </L>
      <Snow count={40} seed={9} />
      <div className="vignette" />
    </div>
  )
}

/* ---------------------------- DIFFERENT ---------------------------- */
export function DifferentScene() {
  return (
    <div className="scene scene-different">
      <L depth={0.04} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="difBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a2a22" />
              <stop offset="1" stopColor="#6b4a34" />
            </linearGradient>
            <radialGradient id="difLamp" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#ffd08a" stopOpacity="0.8" />
              <stop offset="1" stopColor="#ffd08a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#difBg)" />
          <circle cx="600" cy="280" r="420" fill="url(#difLamp)" />
          {/* two screens joined by a thin line of light */}
          <g>
            <rect x="110" y="250" width="300" height="190" rx="10" fill="#1a1210" stroke="#a37a52" strokeWidth="4" />
            <rect x="124" y="264" width="272" height="162" fill="#e8c88f" opacity="0.5" />
            <rect x="790" y="250" width="300" height="190" rx="10" fill="#1a1210" stroke="#a37a52" strokeWidth="4" />
            <rect x="804" y="264" width="272" height="162" fill="#e8c88f" opacity="0.5" />
            <path d="M410 345 Q600 250 790 345" fill="none" stroke="#ffd9a0" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" className="thread" />
          </g>
          <rect x="0" y="690" width="1200" height="110" fill="#2a1d16" />
        </svg>
      </L>
      <L depth={0.14} className="chars dif-chars">
        <Abdurrahman className="dif-abd" grade="grade-warm" />
        <Youmna className="dif-you" grade="grade-warm" />
      </L>
      <Dust count={18} seed={8} />
      <div className="vignette" />
    </div>
  )
}

/* ------------------------------ FAITH ------------------------------ */
function Mosque({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="#241a26">
        <path d="M380 800 V470 Q380 300 600 300 Q820 300 820 470 V800Z" />
        <rect x="596" y="240" width="8" height="64" />
        <circle cx="600" cy="232" r="14" />
        <rect x="250" y="360" width="44" height="440" />
        <path d="M242 360 H302 L272 290Z" />
        <rect x="906" y="360" width="44" height="440" />
        <path d="M898 360 H958 L928 290Z" />
        <rect x="0" y="720" width="1200" height="80" />
      </g>
      <g fill="#ffd9a0" opacity="0.9">
        <path d="M560 800 V620 Q560 560 600 560 Q640 560 640 620 V800Z" />
        <rect x="462" y="560" width="30" height="60" rx="15" />
        <rect x="708" y="560" width="30" height="60" rx="15" />
        <rect x="262" y="450" width="20" height="36" rx="10" />
        <rect x="918" y="450" width="20" height="36" rx="10" />
      </g>
    </svg>
  )
}

export function FaithScene() {
  return (
    <div className="scene scene-faith">
      <L depth={0.04} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="faithSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2c3558" />
              <stop offset="0.6" stopColor="#c58b6a" />
              <stop offset="1" stopColor="#f2c58a" />
            </linearGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#faithSky)" />
          <circle cx="880" cy="170" r="30" fill="#fff3d6" opacity="0.9" />
          <circle cx="880" cy="170" r="70" fill="#fff3d6" opacity="0.12" />
        </svg>
      </L>
      <L depth={0.1} className="fill">
        <Mosque />
      </L>
      <L depth={0.18} className="chars faith-chars">
        {/* an open book glowing softly at his feet */}
        <svg className="open-book" viewBox="0 0 300 120" aria-hidden="true">
          <defs>
            <radialGradient id="bookGlow" cx="0.5" cy="0.4" r="0.6">
              <stop offset="0" stopColor="#ffe6b0" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ffe6b0" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="150" cy="50" rx="150" ry="60" fill="url(#bookGlow)" />
          <path d="M150 40 Q95 22 30 36 V92 Q95 78 150 96Z" fill="#f6ecd5" />
          <path d="M150 40 Q205 22 270 36 V92 Q205 78 150 96Z" fill="#efe2c4" />
          <path d="M150 40 V96" stroke="#b79a68" strokeWidth="2" />
          <g stroke="#b79a68" strokeWidth="1.5" strokeOpacity="0.7">
            <path d="M48 50 Q95 40 138 52" /><path d="M48 62 Q95 52 138 64" /><path d="M48 74 Q95 64 138 76" />
            <path d="M162 52 Q205 40 252 50" /><path d="M162 64 Q205 52 252 62" /><path d="M162 76 Q205 64 252 74" />
          </g>
        </svg>
        <Abdurrahman className="faith-abd" grade="grade-spiritual" />
      </L>
      <Dust count={20} seed={14} />
      <div className="vignette" />
    </div>
  )
}

/* ------------------------------ RETURN ----------------------------- */
export function ReturnScene() {
  return (
    <div className="scene scene-return">
      <L depth={0.04} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="retBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a2233" />
              <stop offset="1" stopColor="#5a4030" />
            </linearGradient>
            <radialGradient id="retLight" cx="0.5" cy="0.3" r="0.6">
              <stop offset="0" stopColor="#ffe2a8" stopOpacity="0.7" />
              <stop offset="1" stopColor="#ffe2a8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#retBg)" />
          {/* arched window with morning light */}
          <path d="M820 520 V250 Q820 130 930 130 Q1040 130 1040 250 V520Z" fill="#f4d79c" opacity="0.85" />
          <path d="M930 130 V520 M820 330 H1040" stroke="#5a4030" strokeWidth="6" />
          <ellipse cx="600" cy="260" rx="560" ry="360" fill="url(#retLight)" />
          {/* prayer rug */}
          <path d="M330 720 L870 720 L930 790 L270 790Z" fill="#6e2f3a" />
          <path d="M370 730 L830 730 L880 780 L320 780Z" fill="none" stroke="#e2b873" strokeWidth="3" />
          <path d="M600 735 Q640 755 600 775 Q560 755 600 735Z" fill="#e2b873" opacity="0.8" />
          {/* wooden Quran stand */}
          <g transform="translate(150 560)">
            <path d="M0 140 L80 0 L160 140" fill="none" stroke="#3b2a1e" strokeWidth="10" strokeLinecap="round" />
            <path d="M20 60 H140 L150 20 H10Z" fill="#f2e6c8" />
            <path d="M30 30 H130" stroke="#b79a68" strokeWidth="2" />
          </g>
          <rect x="0" y="790" width="1200" height="10" fill="#1d1620" />
        </svg>
      </L>
      <L depth={0.14} className="chars ret-chars">
        <Youmna className="ret-you" grade="grade-spiritual" />
      </L>
      <Dust count={26} seed={31} />
      <div className="vignette" />
    </div>
  )
}

/* ----------------------------- DISTANCE ---------------------------- */
export function DistanceScene() {
  return (
    <div className="scene scene-distance">
      <L depth={0.04} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="disLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1e2a55" />
              <stop offset="1" stopColor="#c27a6c" />
            </linearGradient>
            <linearGradient id="disRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a2358" />
              <stop offset="1" stopColor="#e6a35e" />
            </linearGradient>
            <clipPath id="clipL"><rect x="0" y="0" width="600" height="800" /></clipPath>
            <clipPath id="clipR"><rect x="600" y="0" width="600" height="800" /></clipPath>
          </defs>
          {/* AMERICA: skyline */}
          <g clipPath="url(#clipL)">
            <rect width="600" height="800" fill="url(#disLeft)" />
            <g fill="#141a33">
              <rect x="20" y="420" width="70" height="380" /><rect x="100" y="340" width="60" height="460" />
              <rect x="170" y="460" width="80" height="340" /><rect x="260" y="300" width="64" height="500" />
              <path d="M290 300 L292 240 L294 300Z" />
              <rect x="334" y="400" width="90" height="400" /><rect x="434" y="350" width="60" height="450" />
              <rect x="504" y="440" width="90" height="360" />
            </g>
            <g fill="#ffd9a0" opacity="0.65">
              {Array.from({ length: 34 }, (_, i) => (
                <rect key={i} x={30 + ((i * 53) % 540)} y={360 + ((i * 71) % 300)} width="6" height="9" />
              ))}
            </g>
          </g>
          {/* EGYPT: pyramids & minaret */}
          <g clipPath="url(#clipR)">
            <rect x="600" width="600" height="800" fill="url(#disRight)" />
            <circle cx="1030" cy="250" r="46" fill="#fff0c9" opacity="0.85" />
            <path d="M600 800 V640 Q800 600 1000 640 T1200 620 V800Z" fill="#7a4a34" />
            <path d="M640 650 L800 440 L960 650Z" fill="#3a2430" />
            <path d="M800 440 L960 650 L880 650Z" fill="#2a1a24" />
            <path d="M900 660 L1010 520 L1120 660Z" fill="#3a2430" />
            <rect x="660" y="520" width="14" height="140" fill="#2a1a24" />
            <path d="M656 520 H678 L667 480Z" fill="#2a1a24" />
          </g>
          <path d="M600 0 V800" stroke="#fff" strokeOpacity="0.12" strokeWidth="2" />
        </svg>
      </L>
      <L depth={0.12} className="fill">
        {/* the line of distance between the two */}
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M290 520 Q600 220 910 520" fill="none" stroke="#ffe6b0" strokeWidth="2.5" strokeDasharray="3 12" strokeLinecap="round" className="thread" />
        </svg>
      </L>
      <L depth={0.18} className="chars dis-chars">
        <Abdurrahman className="dis-abd" grade="grade-dusk" />
        <Youmna className="dis-you" grade="grade-dusk" />
      </L>
      <div className="map-labels" aria-hidden="true">
        <span>America</span>
        <span>Egypt</span>
      </div>
      <div className="vignette" />
    </div>
  )
}

/* ------------------------------ ENDING ----------------------------- */
export function EndingScene() {
  return (
    <div className="scene scene-ending">
      <L depth={0.03} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="endSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a2a58" />
              <stop offset="0.45" stopColor="#d4745a" />
              <stop offset="0.75" stopColor="#f6b25c" />
              <stop offset="1" stopColor="#ffe3a1" />
            </linearGradient>
            <radialGradient id="endSun" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#fff2c8" />
              <stop offset="0.35" stopColor="#ffd37a" stopOpacity="0.9" />
              <stop offset="1" stopColor="#ffb25a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="800" fill="url(#endSky)" />
          <circle cx="600" cy="560" r="330" fill="url(#endSun)" />
          <g fill="#fff" opacity="0.18">
            <ellipse cx="260" cy="200" rx="200" ry="14" /><ellipse cx="900" cy="150" rx="240" ry="12" />
            <ellipse cx="760" cy="300" rx="180" ry="10" />
          </g>
        </svg>
      </L>
      <L depth={0.1} className="fill">
        <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 640 Q250 600 520 640 T1200 610 V800 H0Z" fill="#3a2230" />
          <path d="M0 700 Q300 650 600 700 T1200 680 V800 H0Z" fill="#241524" />
        </svg>
      </L>
      <L depth={0.18} className="chars end-chars">
        {/* Seen from a distance as silhouettes, looking toward the horizon: the future is still unwritten */}
        <Abdurrahman silhouette className="end-abd" />
        <Youmna silhouette className="end-you" />
      </L>
      <Dust count={20} seed={41} />
      <div className="vignette soft" />
    </div>
  )
}
