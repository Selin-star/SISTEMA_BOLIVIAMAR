import { RainbowLogo } from './RainbowLogo.jsx'

/**
 * Composición libre del hero: el arcoíris oficial se extiende de izquierda a
 * derecha y termina en una nube que da origen al mensaje de la juguetería.
 * No usa tarjetas, marcos ni paneles de fondo.
 */
export function RainbowHeroArt() {
  return (
    <div className="ts-hero-art">
      <div className="ts-hero-art-scene">
        <svg
          className="ts-hero-rainbow"
          viewBox="0 0 640 500"
          role="img"
          aria-label="Arcoíris de BOLIVIAMAR que termina en una nube"
          focusable="false"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="tsRainbowShadow" x="-25%" y="-25%" width="150%" height="160%">
              <feDropShadow
                dx="0"
                dy="10"
                stdDeviation="13"
                floodColor="#a8141f"
                floodOpacity="0.13"
              />
            </filter>
            <filter id="tsCloudShadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow
                dx="0"
                dy="12"
                stdDeviation="16"
                floodColor="#a8141f"
                floodOpacity="0.14"
              />
            </filter>
            <linearGradient id="tsRainbowFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.16" stopColor="#ffffff" stopOpacity="1" />
            </linearGradient>
            <mask id="tsRainbowFadeMask">
              <rect width="640" height="500" fill="url(#tsRainbowFade)" />
            </mask>
          </defs>

          <g
            fill="none"
            strokeLinecap="round"
            strokeWidth="21"
            filter="url(#tsRainbowShadow)"
            mask="url(#tsRainbowFadeMask)"
          >
            <path d="M0 380C120 60 410 30 590 322" stroke="#d21f2c" />
            <path d="M0 398C128 90 408 66 582 340" stroke="#f08a24" />
            <path d="M0 416C136 120 406 102 574 358" stroke="#f7c948" />
            <path d="M0 434C144 150 404 138 566 376" stroke="#35a36b" />
            <path d="M0 452C152 180 402 174 558 394" stroke="#3b82f6" />
          </g>

          <g fill="#ffd166">
            <path
              d="M470 78c1.9 8.9 5.7 12.7 14.6 14.6-8.9 1.9-12.7 5.7-14.6 14.6-1.9-8.9-5.7-12.7-14.6-14.6 8.9-1.9 12.7-5.7 14.6-14.6Z"
              opacity="0.95"
            />
            <path
              d="M132 196c1.3 6.2 4 8.9 10.2 10.2-6.2 1.3-8.9 4-10.2 10.2-1.3-6.2-4-8.9-10.2-10.2 6.2-1.3 8.9-4 10.2-10.2Z"
              opacity="0.8"
            />
            <circle cx="600" cy="190" r="4" opacity="0.85" />
            <circle cx="86" cy="300" r="3" opacity="0.6" />
          </g>
          <g fill="#ff8fa3">
            <circle cx="548" cy="112" r="4.5" opacity="0.75" />
            <circle cx="196" cy="150" r="3" opacity="0.55" />
          </g>
          <circle cx="360" cy="92" r="3.5" fill="#3b82f6" opacity="0.55" />

          <g filter="url(#tsCloudShadow)" transform="matrix(1.02 0 0 1.15 -10.82 -51.9)">
            <path
              d="M470 400c-17 0-31-14-31-31 0-16 13-30 29-31 2-26 24-46 50-46 20 0 38 12 47 30 6-5 14-8 23-8 20 0 36 16 36 36 0 3 0 5-1 8 12 4 20 15 20 28 0 17-14 31-31 31Z"
              fill="#ffffff"
              stroke="#f0cfd2"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M499 359c2-17 16-30 33-31"
              fill="none"
              stroke="#ffe3e6"
              strokeLinecap="round"
              strokeWidth="3"
            />
          </g>

          <g fill="#ffd166">
            <circle cx="516" cy="432" r="4" opacity="0.9" />
            <circle cx="548" cy="458" r="3" opacity="0.7" />
            <circle cx="590" cy="474" r="2.4" opacity="0.55" />
          </g>
        </svg>
      </div>

      <div className="ts-hero-message">
        <span className="ts-hero-message-brand">
          <RainbowLogo title="Arcoíris BOLIVIAMAR" />
          <span>BOLIVIAMAR</span>
        </span>
        <p className="ts-hero-message-title">
          Imagina, juega y <span>crea</span>.
        </p>
        <p className="ts-hero-message-sub">Un arcoíris de juguetes para cada sonrisa.</p>
      </div>
    </div>
  )
}
