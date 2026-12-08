export function RainbowLogo({ className = '', title = 'Arcoíris BOLIVIAMAR' }) {
  return (
    <svg
      className={`rainbow-logo${className ? ` ${className}` : ''}`}
      viewBox="0 0 68 52"
      role="img"
      aria-label={title}
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" strokeLinecap="round" strokeWidth="4.4">
        <path d="M3 46a29 29 0 0 1 58 0" stroke="#d21f2c" />
        <path d="M7.5 46a24.5 24.5 0 0 1 49 0" stroke="#f08a24" />
        <path d="M12 46a20 20 0 0 1 40 0" stroke="#f7c948" />
        <path d="M16.5 46a15.5 15.5 0 0 1 31 0" stroke="#35a36b" />
        <path d="M21 46a11 11 0 0 1 22 0" stroke="#3b82f6" />
      </g>

      <path
        d="M43 48.4C40.2 48.4 38 46.3 38 43.7C38 41.2 39.7 39.1 42 38.8C42.6 35.2 45.5 32.7 49 32.7C52 32.7 54.6 34.4 55.8 36.9C56.9 35.8 58.4 35.1 60 35.1C63.2 35.1 65.8 37.7 65.8 40.9C65.8 41.2 65.8 41.5 65.7 41.8C67.1 42.4 68 43.7 68 45.2C68 46.9 66.9 48.4 65.4 48.4Z"
        fill="#ffffff"
        stroke="#efc9cc"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      <path
        d="M60.2 9.2l1.35 3.25 3.25 1.35-3.25 1.35-1.35 3.25-1.35-3.25-3.25-1.35 3.25-1.35z"
        fill="#ffd166"
      />
      <circle cx="8.2" cy="30.6" r="1.5" fill="#ffd166" />
    </svg>
  )
}
