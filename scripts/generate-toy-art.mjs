import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const outDir = process.argv[2]
if (!outDir) {
  console.error('Falta el directorio de salida')
  process.exit(1)
}
mkdirSync(outDir, { recursive: true })

const TONES = {
  red: ['#fff1ef', '#ffd6d1'],
  sky: ['#eef9ff', '#c9e7ff'],
  mint: ['#edfff6', '#c8f4e2'],
  lemon: ['#fffbea', '#ffe6a1'],
  rose: ['#fff1f5', '#ffd3e0'],
  orange: ['#fff4e8', '#ffd5ad'],
  green: ['#f0fff0', '#c4efc8'],
  violet: ['#f5f0ff', '#ddd0ff'],
}

const wrap = (tone, label, content) => {
  const [soft, strong] = TONES[tone] || TONES.red
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="${label}">
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="78%">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.55" stop-color="${soft}"/>
      <stop offset="1" stop-color="${strong}"/>
    </radialGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f6bd7e"/>
      <stop offset="1" stop-color="#c97a3c"/>
    </linearGradient>
    <linearGradient id="red" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff5a57"/>
      <stop offset="1" stop-color="#d40000"/>
    </linearGradient>
    <linearGradient id="blue" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#76c7ff"/>
      <stop offset="1" stop-color="#2b8ed6"/>
    </linearGradient>
    <linearGradient id="yellow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe882"/>
      <stop offset="1" stop-color="#f3b400"/>
    </linearGradient>
    <linearGradient id="green" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8be08f"/>
      <stop offset="1" stop-color="#3aa54a"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="12" stdDeviation="11" flood-color="#7a1b22" flood-opacity="0.18"/>
    </filter>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#7a1b22" flood-opacity="0.14"/>
    </filter>
  </defs>
  <rect width="400" height="400" fill="url(#bg)"/>
  <g fill="none" stroke-linecap="round" opacity="0.55">
    <path d="M-26 358a226 226 0 0 1 452 0" stroke="#ff0000" stroke-width="18" opacity="0.06"/>
    <path d="M-14 358a214 214 0 0 1 428 0" stroke="#ff8a00" stroke-width="16" opacity="0.06"/>
    <path d="M-2 358a202 202 0 0 1 404 0" stroke="#ffc83d" stroke-width="14" opacity="0.07"/>
    <path d="M10 358a190 190 0 0 1 380 0" stroke="#3ecf8e" stroke-width="12" opacity="0.07"/>
    <path d="M22 358a178 178 0 0 1 356 0" stroke="#3b82f6" stroke-width="10" opacity="0.07"/>
    <path d="M34 358a166 166 0 0 1 332 0" stroke="#8b5cf6" stroke-width="8" opacity="0.07"/>
  </g>
  <circle cx="68" cy="70" r="46" fill="#ffffff" opacity="0.46"/>
  <circle cx="336" cy="92" r="28" fill="#ffffff" opacity="0.4"/>
  <circle cx="330" cy="320" r="54" fill="#ffffff" opacity="0.34"/>
  <circle cx="52" cy="318" r="24" fill="#ffffff" opacity="0.42"/>
  <g fill="#ffffff" opacity="0.55">
    <path d="M54 70c9-15 30-14 37-1 8-8 22-4 24 7H42c1-9 7-12 12-6z"/>
    <path d="M312 54c7-11 22-10 27 0 6-5 16-2 18 5h-52c1-6 4-8 7-5z" opacity="0.75"/>
  </g>
  <g fill="#ffd166" opacity="0.8">
    <path d="M322 126l2.6 6.2 6.2 2.6-6.2 2.6-2.6 6.2-2.6-6.2-6.2-2.6 6.2-2.6z"/>
    <path d="M74 246l2 4.8 4.8 2-4.8 2-2 4.8-2-4.8-4.8-2 4.8-2z" opacity="0.7"/>
  </g>
  <g fill="#ff5a57" opacity="0.28">
    <circle cx="348" cy="206" r="4"/>
    <circle cx="42" cy="150" r="3"/>
  </g>
  <path d="M0 340c80-26 150 18 230-4 70-20 120 6 170-6v70H0z" fill="#ffffff" opacity="0.3"/>
  <ellipse cx="200" cy="342" rx="122" ry="21" fill="#7a1b22" opacity="0.1"/>
  <g filter="url(#shadow)">
${content}
  </g>
</svg>
`
}

const files = {}

files['abaco-madera.svg'] = wrap('red', 'Ábaco de madera con cuentas de colores', `
    <rect x="90" y="88" width="220" height="224" rx="24" fill="url(#wood)"/>
    <rect x="108" y="106" width="184" height="188" rx="14" fill="#fffaf2"/>
    <rect x="90" y="88" width="220" height="18" rx="9" fill="#b56a30" opacity="0.55"/>
    <g>
      ${[134, 166, 198, 230, 262]
        .map(
          (y) => `<rect x="118" y="${y}" width="164" height="5" rx="2.5" fill="#c08a5a"/>
        ${[0, 1, 2, 3, 4, 5]
          .map((i) => {
            const colors = ['#ff4d4d', '#ffbe0b', '#3fa9f5', '#41c777', '#b06bff', '#ff7eb6']
            const x = 132 + i * 23 + (y % 3) * 3
            return `<circle cx="${x}" cy="${y + 2.5}" r="8.5" fill="${colors[(i + Math.floor(y / 32)) % colors.length]}"/>`
          })
          .join('')}`,
        )
        .join('')}
    </g>
    <rect x="90" y="88" width="10" height="224" rx="5" fill="#a95f29" opacity="0.35"/>
    <circle cx="288" cy="80" r="13" fill="#ff4d4d"/>
    <path d="M281 80l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
`)

files['rompecabezas-animales.svg'] = wrap('sky', 'Rompecabezas de animales de colores', `
    <g transform="rotate(-6 160 160)">
      <rect x="104" y="104" width="102" height="102" rx="18" fill="url(#red)"/>
      <circle cx="206" cy="155" r="18" fill="url(#red)"/>
      <circle cx="155" cy="104" r="18" fill="${TONES.sky[0]}"/>
      <circle cx="150" cy="150" r="22" fill="#fff" opacity="0.22"/>
    </g>
    <g transform="rotate(5 258 156)">
      <rect x="206" y="106" width="100" height="100" rx="18" fill="url(#blue)"/>
      <circle cx="256" cy="206" r="17" fill="url(#blue)"/>
      <circle cx="206" cy="156" r="18" fill="${TONES.sky[0]}"/>
      <path d="M238 148c8-12 28-8 28 8 0 12-18 22-18 22s-18-10-18-22c0-6 4-9 8-8z" fill="#fff" opacity="0.62"/>
    </g>
    <g transform="rotate(4 160 258)">
      <rect x="106" y="212" width="100" height="100" rx="18" fill="url(#yellow)"/>
      <circle cx="156" cy="212" r="17" fill="${TONES.sky[0]}"/>
      <circle cx="206" cy="262" r="18" fill="url(#yellow)"/>
      <circle cx="156" cy="262" r="20" fill="#fff" opacity="0.28"/>
    </g>
    <g transform="rotate(-5 260 260)">
      <rect x="208" y="210" width="100" height="100" rx="18" fill="url(#green)"/>
      <circle cx="258" cy="310" r="18" fill="url(#green)"/>
      <circle cx="258" cy="260" r="17" fill="${TONES.sky[0]}"/>
      <path d="M236 258c4-10 18-12 26-4 8 8 6 20-4 26-10 6-24 0-26-8-1-5 1-10 4-14z" fill="#fff" opacity="0.5"/>
    </g>
    <g fill="#fff" opacity="0.7">
      <circle cx="126" cy="128" r="5"/><circle cx="230" cy="132" r="5"/>
      <circle cx="128" cy="238" r="5"/><circle cx="232" cy="236" r="5"/>
    </g>
`)

files['bloques-construccion.svg'] = wrap('orange', 'Bloques de construcción apilados', `
    <g>
      <rect x="88" y="238" width="118" height="70" rx="12" fill="url(#red)"/>
      <rect x="102" y="222" width="20" height="18" rx="6" fill="#ff7a76"/>
      <rect x="138" y="222" width="20" height="18" rx="6" fill="#ff7a76"/>
      <rect x="174" y="222" width="20" height="18" rx="6" fill="#ff7a76"/>
      <rect x="206" y="238" width="108" height="70" rx="12" fill="url(#blue)"/>
      <rect x="220" y="222" width="19" height="18" rx="6" fill="#8ed3ff"/>
      <rect x="254" y="222" width="19" height="18" rx="6" fill="#8ed3ff"/>
      <rect x="288" y="222" width="19" height="18" rx="6" fill="#8ed3ff"/>
      <rect x="146" y="166" width="116" height="70" rx="12" fill="url(#yellow)"/>
      <rect x="160" y="150" width="20" height="18" rx="6" fill="#ffeaa0"/>
      <rect x="196" y="150" width="20" height="18" rx="6" fill="#ffeaa0"/>
      <rect x="232" y="150" width="20" height="18" rx="6" fill="#ffeaa0"/>
      <rect x="94" y="250" width="106" height="12" rx="6" fill="#fff" opacity="0.18"/>
      <rect x="212" y="250" width="96" height="12" rx="6" fill="#fff" opacity="0.18"/>
      <rect x="152" y="178" width="104" height="12" rx="6" fill="#fff" opacity="0.24"/>
    </g>
    <g fill="#fff" opacity="0.78">
      <circle cx="118" cy="292" r="7"/><circle cx="248" cy="292" r="7"/>
      <circle cx="176" cy="220" r="6"/><circle cx="290" cy="276" r="5"/>
    </g>
    <path d="M96 324h208" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.55"/>
`)

files['pelotas-sensoriales.svg'] = wrap('mint', 'Pelotas sensoriales con texturas', `
    <circle cx="172" cy="212" r="82" fill="url(#red)"/>
    <circle cx="172" cy="212" r="82" fill="none" stroke="#fff" stroke-width="7"/>
    <g fill="#fff" opacity="0.55">
      <circle cx="140" cy="180" r="8"/><circle cx="186" cy="166" r="6"/><circle cx="208" cy="206" r="8"/>
      <circle cx="158" cy="238" r="7"/><circle cx="202" cy="252" r="6"/><circle cx="130" cy="220" r="5"/>
    </g>
    <path d="M118 166c16-22 42-32 66-28" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.5"/>
    <circle cx="276" cy="252" r="56" fill="url(#yellow)"/>
    <circle cx="276" cy="252" r="56" fill="none" stroke="#fff" stroke-width="6"/>
    <g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.5">
      <path d="M246 240l16-14"/><path d="M268 230l16-14"/><path d="M290 240l16-14"/>
      <path d="M246 268l16-14"/><path d="M268 280l16-14"/>
    </g>
    <circle cx="264" cy="142" r="44" fill="url(#blue)"/>
    <circle cx="264" cy="142" r="44" fill="none" stroke="#fff" stroke-width="5"/>
    <g fill="#fff" opacity="0.52">
      <path d="M264 116l5 12 13 2-10 9 3 13-11-7-11 7 3-13-10-9 13-2z"/>
      <path d="M240 158l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>
    </g>
`)

files['memoria-colores.svg'] = wrap('lemon', 'Juego de memoria de colores', `
    <g transform="rotate(-7 140 150)">
      <rect x="86" y="92" width="104" height="126" rx="14" fill="#fff" filter="url(#softShadow)"/>
      <rect x="86" y="92" width="104" height="126" rx="14" fill="none" stroke="#f3c94a" stroke-width="4"/>
      <circle cx="138" cy="148" r="26" fill="url(#red)"/>
    </g>
    <g transform="rotate(5 254 150)">
      <rect x="204" y="94" width="104" height="126" rx="14" fill="#fff" filter="url(#softShadow)"/>
      <rect x="204" y="94" width="104" height="126" rx="14" fill="none" stroke="#63bdf2" stroke-width="4"/>
      <path d="M256 122l10 20 22 3-16 16 4 22-20-10-20 10 4-22-16-16 22-3z" fill="url(#blue)"/>
    </g>
    <g transform="rotate(4 142 274)">
      <rect x="90" y="220" width="104" height="120" rx="14" fill="#fff" filter="url(#softShadow)"/>
      <rect x="90" y="220" width="104" height="120" rx="14" fill="none" stroke="#63d68a" stroke-width="4"/>
      <path d="M142 248l26 44h-52z" fill="url(#green)"/>
    </g>
    <g transform="rotate(-5 258 274)">
      <rect x="206" y="220" width="104" height="120" rx="14" fill="#fff" filter="url(#softShadow)"/>
      <rect x="206" y="220" width="104" height="120" rx="14" fill="none" stroke="#c39bff" stroke-width="4"/>
      <rect x="240" y="254" width="36" height="36" rx="10" fill="url(#red)" transform="rotate(12 258 272)"/>
    </g>
    <g fill="#fff" opacity="0.85">
      <circle cx="112" cy="116" r="5"/><circle cx="230" cy="118" r="5"/>
      <circle cx="116" cy="244" r="5"/><circle cx="232" cy="244" r="5"/>
    </g>
`)

files['letras-magneticas.svg'] = wrap('red', 'Letras magnéticas para aprender', `
    <g transform="rotate(-8 128 180)">
      <rect x="76" y="128" width="104" height="104" rx="22" fill="url(#red)"/>
      <text x="128" y="205" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="900" fill="#fff" text-anchor="middle">A</text>
    </g>
    <g transform="rotate(4 202 160)">
      <rect x="150" y="108" width="104" height="104" rx="22" fill="url(#yellow)"/>
      <text x="202" y="185" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="900" fill="#b45300" text-anchor="middle">B</text>
    </g>
    <g transform="rotate(-4 272 198)">
      <rect x="220" y="146" width="104" height="104" rx="22" fill="url(#blue)"/>
      <text x="272" y="223" font-family="Arial, Helvetica, sans-serif" font-size="64" font-weight="900" fill="#fff" text-anchor="middle">C</text>
    </g>
    <g fill="#fff" opacity="0.42">
      <circle cx="100" cy="152" r="7"/><circle cx="174" cy="132" r="7"/><circle cx="244" cy="170" r="7"/>
    </g>
    <g transform="translate(112 278)">
      <rect x="0" y="0" width="44" height="44" rx="13" fill="url(#green)"/>
      <text x="22" y="32" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="900" fill="#fff" text-anchor="middle">1</text>
    </g>
    <g transform="translate(172 290)">
      <rect x="0" y="0" width="44" height="44" rx="13" fill="url(#blue)"/>
      <text x="22" y="32" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="900" fill="#fff" text-anchor="middle">2</text>
    </g>
    <g transform="translate(232 278)">
      <rect x="0" y="0" width="44" height="44" rx="13" fill="url(#yellow)"/>
      <text x="22" y="32" font-family="Arial, Helvetica, sans-serif" font-size="26" font-weight="900" fill="#b45300" text-anchor="middle">3</text>
    </g>
`)

files['oso-peluche.svg'] = wrap('rose', 'Oso de peluche gigante', `
    <circle cx="140" cy="116" r="34" fill="#c98655"/>
    <circle cx="260" cy="116" r="34" fill="#c98655"/>
    <circle cx="140" cy="116" r="19" fill="#f2c6a4"/>
    <circle cx="260" cy="116" r="19" fill="#f2c6a4"/>
    <circle cx="200" cy="174" r="82" fill="#d99a67"/>
    <ellipse cx="200" cy="196" rx="42" ry="32" fill="#f6d2b3"/>
    <ellipse cx="200" cy="184" rx="13" ry="10" fill="#5b3426"/>
    <ellipse cx="200" cy="208" rx="11" ry="7" fill="#5b3426" opacity="0.75"/>
    <path d="M200 197v9M186 212c4 7 24 7 28 0" fill="none" stroke="#5b3426" stroke-width="4" stroke-linecap="round"/>
    <circle cx="170" cy="160" r="9" fill="#3d2118"/>
    <circle cx="230" cy="160" r="9" fill="#3d2118"/>
    <circle cx="173" cy="157" r="3" fill="#fff"/>
    <circle cx="233" cy="157" r="3" fill="#fff"/>
    <circle cx="154" cy="196" r="11" fill="#ff9db5" opacity="0.65"/>
    <circle cx="246" cy="196" r="11" fill="#ff9db5" opacity="0.65"/>
    <ellipse cx="200" cy="292" rx="66" ry="60" fill="#d99a67"/>
    <ellipse cx="200" cy="300" rx="40" ry="38" fill="#f6d2b3"/>
    <ellipse cx="128" cy="296" rx="24" ry="34" fill="#c98655" transform="rotate(18 128 296)"/>
    <ellipse cx="272" cy="296" rx="24" ry="34" fill="#c98655" transform="rotate(-18 272 296)"/>
    <ellipse cx="164" cy="344" rx="26" ry="17" fill="#c98655"/>
    <ellipse cx="236" cy="344" rx="26" ry="17" fill="#c98655"/>
    <path d="M170 246l30 22 30-22-8 34h-44z" fill="url(#red)"/>
    <circle cx="200" cy="260" r="7" fill="#fff"/>
`)

files['auto-carreras.svg'] = wrap('violet', 'Auto de carreras deportivo', `
    <path d="M78 250c0-20 16-34 36-34h22l24-38c6-9 16-14 26-14h42c12 0 23 6 29 16l16 28h26c18 0 32 13 32 30v14c0 8-6 14-14 14H92c-8 0-14-6-14-14z" fill="url(#red)"/>
    <path d="M160 214h70l-18-30c-3-5-9-8-15-8h-23c-6 0-11 3-15 8z" fill="#bfefff"/>
    <path d="M166 210h58l-13-24c-2-4-6-6-11-6h-20c-5 0-9 2-12 6z" fill="#7ed3ff"/>
    <path d="M90 246h228" stroke="#fff" stroke-width="7" opacity="0.4"/>
    <rect x="84" y="204" width="52" height="12" rx="6" fill="#ffb3af"/>
    <rect x="270" y="208" width="44" height="10" rx="5" fill="#ffe066"/>
    <path d="M306 206l22-18v18z" fill="#d40000"/>
    <circle cx="146" cy="282" r="30" fill="#2c1a20"/>
    <circle cx="146" cy="282" r="15" fill="#d8d8dc"/>
    <circle cx="274" cy="282" r="30" fill="#2c1a20"/>
    <circle cx="274" cy="282" r="15" fill="#d8d8dc"/>
    <g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.55">
      <path d="M52 196h34"/><path d="M44 218h42"/><path d="M58 240h28"/>
    </g>
    <circle cx="228" cy="238" r="8" fill="#fff" opacity="0.8"/>
`)

files['set-cocina.svg'] = wrap('orange', 'Set de cocina infantil', `
    <rect x="74" y="260" width="252" height="40" rx="14" fill="#f7d4a8"/>
    <rect x="74" y="260" width="252" height="12" rx="6" fill="#e7b77a"/>
    <ellipse cx="200" cy="264" rx="70" ry="22" fill="#ffb3ad"/>
    <path d="M132 224h136l-12 44H144z" fill="url(#red)"/>
    <rect x="126" y="214" width="148" height="20" rx="10" fill="#e52b25"/>
    <rect x="186" y="198" width="28" height="18" rx="9" fill="#b81c17"/>
    <path d="M120 232c-24 0-30 34-6 40" fill="none" stroke="#b81c17" stroke-width="12" stroke-linecap="round"/>
    <path d="M280 232c24 0 30 34 6 40" fill="none" stroke="#b81c17" stroke-width="12" stroke-linecap="round"/>
    <path d="M176 184c-10-14 12-20 2-34M204 180c-10-14 12-20 2-34M232 184c-10-14 12-20 2-34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.85"/>
    <g transform="rotate(18 300 250)">
      <rect x="294" y="176" width="10" height="100" rx="5" fill="#b9824c"/>
      <ellipse cx="299" cy="282" rx="17" ry="24" fill="#d8a05c"/>
    </g>
    <g transform="translate(80 218)">
      <rect x="0" y="0" width="30" height="48" rx="9" fill="#fff"/>
      <rect x="0" y="0" width="30" height="14" rx="7" fill="#8ed3ff"/>
      <circle cx="10" cy="9" r="2" fill="#fff"/><circle cx="20" cy="9" r="2" fill="#fff"/>
    </g>
    <circle cx="104" cy="290" r="7" fill="#41c777"/>
    <circle cx="286" cy="292" r="9" fill="#ffbe0b"/>
`)

files['dinosaurio-jurasico.svg'] = wrap('green', 'Dinosaurio jurásico de juguete', `
    <path d="M118 300c-34-8-44-48-18-70l22-18c-10-30 8-58 38-62 16-2 29 4 38 15l20-24c8-10 24-8 28 5l8 24c40 4 68 34 68 74 0 40-32 66-76 66h-78c-18 0-34-4-50-10z" fill="url(#green)"/>
    <path d="M80 292c-28 4-46-14-42-36 4-20 24-28 40-18l24 14" fill="none" stroke="url(#green)" stroke-width="24" stroke-linecap="round"/>
    <path d="M136 170l-6-30 28 20M168 148l2-36 24 30M204 146l16-32 12 34" fill="none" stroke="#ffb703" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="232" cy="274" rx="54" ry="44" fill="#d8ffc9" opacity="0.75"/>
    <circle cx="252" cy="184" r="10" fill="#224218"/>
    <circle cx="255" cy="181" r="3.5" fill="#fff"/>
    <path d="M272 208c10 8 4 22-8 24" fill="none" stroke="#224218" stroke-width="5" stroke-linecap="round"/>
    <circle cx="286" cy="198" r="7" fill="#ff8fa3" opacity="0.7"/>
    <path d="M130 318h34l-6 22h-28zM196 322h34l-6 18h-28z" fill="#2f8a3c"/>
    <path d="M248 144c14-14 34-12 42 2" fill="none" stroke="#2f8a3c" stroke-width="7" stroke-linecap="round"/>
    <g fill="#fff" opacity="0.45">
      <circle cx="162" cy="238" r="7"/><circle cx="196" cy="258" r="5"/><circle cx="144" cy="266" r="4"/>
    </g>
`)

files['avion-control-remoto.svg'] = wrap('sky', 'Avión a control remoto con luces LED', `
    <g transform="rotate(-8 200 210)">
      <path d="M72 216c0-12 10-22 22-22h58l62-58c10-10 26-10 36 0l20 20-46 38h66c24 0 40 10 40 22s-16 22-40 22h-66l46 38-20 20c-10 10-26 10-36 0l-62-58H94c-12 0-22-10-22-22z" fill="url(#red)"/>
      <path d="M158 194h58l-22-38h-22c-7 0-14 4-18 10z" fill="#c9efff"/>
      <path d="M164 190h44l-17-28h-16c-5 0-10 3-13 8z" fill="#72cdf7"/>
      <path d="M148 238h78" stroke="#fff" stroke-width="7" opacity="0.45" stroke-linecap="round"/>
      <circle cx="306" cy="216" r="24" fill="#cfd8e3"/>
      <circle cx="306" cy="216" r="9" fill="#7d8b9a"/>
      <path d="M306 192v-22M306 240v22M282 216h-16M330 216h16" stroke="#eef6ff" stroke-width="7" stroke-linecap="round"/>
      <circle cx="110" cy="216" r="8" fill="#ffe066"/>
      <path d="M238 148l14-12M250 160l14-12" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.6"/>
    </g>
    <g fill="#fff" opacity="0.72">
      <ellipse cx="84" cy="120" rx="38" ry="17"/><ellipse cx="112" cy="108" rx="24" ry="15"/>
      <ellipse cx="316" cy="300" rx="34" ry="15"/><ellipse cx="290" cy="290" rx="21" ry="13"/>
    </g>
`)

files['muneca-vestidos.svg'] = wrap('rose', 'Muñeca con vestidos intercambiables', `
    <path d="M156 116c0-30 20-50 44-50s44 20 44 50c0 16-6 28-18 38h-52c-12-10-18-22-18-38z" fill="#7a4a2c"/>
    <circle cx="200" cy="120" r="40" fill="#ffd6b8"/>
    <path d="M160 104c8-26 30-38 40-38s32 12 40 38c-10-6-24-10-40-10s-30 4-40 10z" fill="#7a4a2c"/>
    <circle cx="185" cy="118" r="5" fill="#3d2b2b"/>
    <circle cx="215" cy="118" r="5" fill="#3d2b2b"/>
    <path d="M190 134c4 5 16 5 20 0" fill="none" stroke="#d85b6a" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="172" cy="130" r="6" fill="#ff9db5" opacity="0.6"/>
    <circle cx="228" cy="130" r="6" fill="#ff9db5" opacity="0.6"/>
    <path d="M168 158h64l40 112c-18 14-44 22-72 22s-54-8-72-22z" fill="url(#red)"/>
    <path d="M182 174h36l12 26h-60z" fill="#fff" opacity="0.5"/>
    <path d="M166 168l-28 66c-4 10 8 18 17 10l34-38zM234 168l28 66c4 10-8 18-17 10l-34-38z" fill="#ffd6b8"/>
    <path d="M176 282l-8 46h26l10-46zM224 282l8 46h-26l-10-46z" fill="#ffd6b8"/>
    <path d="M156 328h34v10h-34zM210 328h34v10h-34z" fill="#c40000"/>
    <path d="M200 160l-12 18 12 12 12-12z" fill="#ffd166"/>
    <circle cx="200" cy="174" r="5" fill="#fff"/>
    <g fill="#fff" opacity="0.65">
      <circle cx="146" cy="98" r="5"/><circle cx="252" cy="100" r="5"/><circle cx="142" cy="244" r="5"/>
    </g>
`)

files['maletin-doctor.svg'] = wrap('mint', 'Maletín de doctor con instrumentos de juguete', `
    <rect x="96" y="170" width="208" height="140" rx="26" fill="url(#red)"/>
    <rect x="96" y="170" width="208" height="140" rx="26" fill="none" stroke="#a80000" stroke-width="5"/>
    <path d="M164 170v-18c0-12 10-22 22-22h28c12 0 22 10 22 22v18" fill="none" stroke="#a80000" stroke-width="12"/>
    <rect x="180" y="208" width="40" height="18" rx="6" fill="#fff"/>
    <rect x="191" y="197" width="18" height="40" rx="6" fill="#fff"/>
    <path d="M112 214c34 12 44 46 18 62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.55"/>
    <path d="M290 224c-26 0-32 26-10 34" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.55"/>
    <g transform="translate(252 250)">
      <path d="M0 0v22c0 16 24 16 24 0V0" fill="none" stroke="#e8f6ff" stroke-width="7" stroke-linecap="round"/>
      <circle cx="12" cy="48" r="12" fill="#e8f6ff"/>
      <circle cx="12" cy="48" r="6" fill="#7bc8ff"/>
    </g>
    <g transform="translate(262 172)">
      <rect x="0" y="0" width="28" height="54" rx="9" fill="#fff"/>
      <rect x="0" y="0" width="28" height="16" rx="8" fill="#8ed3ff"/>
      <path d="M8 30h12M8 40h12" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(126 246)">
      <rect x="0" y="0" width="54" height="18" rx="9" fill="#ffe6a1" transform="rotate(-18 27 9)"/>
      <circle cx="14" cy="9" r="3" fill="#fff" opacity="0.7"/><circle cx="30" cy="9" r="3" fill="#fff" opacity="0.7"/>
    </g>
    <g fill="#fff" opacity="0.7">
      <circle cx="140" cy="206" r="4"/><circle cx="272" cy="206" r="4"/>
    </g>
`)

files['cubo-magico.svg'] = wrap('violet', 'Cubo mágico 3x3 de colores', (() => {
  const colors = ['#ff4d4d', '#ffbe0b', '#3fa9f5', '#41c777', '#b06bff', '#ff7eb6']
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const poly = (points, fill) =>
    `<polygon points="${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="${fill}" stroke="#2b1738" stroke-width="2.5" stroke-linejoin="round"/>`
  let cells = ''
  // top face
  const top = [
    [200, 86],
    [294, 140],
    [200, 194],
    [106, 140],
  ]
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      const p00 = lerp(lerp(top[0], top[1], c / 3), lerp(top[3], top[2], c / 3), r / 3)
      const p10 = lerp(lerp(top[0], top[1], (c + 1) / 3), lerp(top[3], top[2], (c + 1) / 3), r / 3)
      const p11 = lerp(lerp(top[0], top[1], (c + 1) / 3), lerp(top[3], top[2], (c + 1) / 3), (r + 1) / 3)
      const p01 = lerp(lerp(top[0], top[1], c / 3), lerp(top[3], top[2], c / 3), (r + 1) / 3)
      cells += poly([p00, p10, p11, p01], colors[(r * 3 + c + 1) % colors.length])
    }
  }
  // left face
  const left = [
    [106, 140],
    [200, 194],
    [200, 296],
    [106, 242],
  ]
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      const p00 = lerp(lerp(left[0], left[1], c / 3), lerp(left[3], left[2], c / 3), r / 3)
      const p10 = lerp(lerp(left[0], left[1], (c + 1) / 3), lerp(left[3], left[2], (c + 1) / 3), r / 3)
      const p11 = lerp(lerp(left[0], left[1], (c + 1) / 3), lerp(left[3], left[2], (c + 1) / 3), (r + 1) / 3)
      const p01 = lerp(lerp(left[0], left[1], c / 3), lerp(left[3], left[2], c / 3), (r + 1) / 3)
      cells += poly([p00, p10, p11, p01], colors[(r * 3 + c + 3) % colors.length])
    }
  }
  // right face
  const right = [
    [200, 194],
    [294, 140],
    [294, 242],
    [200, 296],
  ]
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      const p00 = lerp(lerp(right[0], right[1], c / 3), lerp(right[3], right[2], c / 3), r / 3)
      const p10 = lerp(lerp(right[0], right[1], (c + 1) / 3), lerp(right[3], right[2], (c + 1) / 3), r / 3)
      const p11 = lerp(lerp(right[0], right[1], (c + 1) / 3), lerp(right[3], right[2], (c + 1) / 3), (r + 1) / 3)
      const p01 = lerp(lerp(right[0], right[1], c / 3), lerp(right[3], right[2], c / 3), (r + 1) / 3)
      cells += poly([p00, p10, p11, p01], colors[(r * 3 + c + 5) % colors.length])
    }
  }
  return `<g>${cells}</g>
    <path d="M200 86l94 54-94 54-94-54z" fill="none" stroke="#fff" stroke-width="4" opacity="0.28"/>
    <g fill="#fff" opacity="0.55">
      <circle cx="118" cy="104" r="5"/><circle cx="298" cy="270" r="5"/><circle cx="82" cy="282" r="4"/>
    </g>`
})())

files['set-playa.svg'] = wrap('lemon', 'Set de playa con balde y pala', `
    <path d="M64 322c40-40 90-42 136-22 42 18 92 16 136-8v68H64z" fill="#f7d9a0"/>
    <path d="M64 340c48-26 90-20 136-4 44 15 88 12 136-10v34H64z" fill="#f2c97e"/>
    <path d="M128 196h132l-16 108c-2 14-14 24-28 24h-44c-14 0-26-10-28-24z" fill="url(#red)"/>
    <path d="M128 196h132l-3 22H131z" fill="#ff8a86"/>
    <path d="M136 214h112" stroke="#fff" stroke-width="7" opacity="0.38"/>
    <path d="M146 196c0-34 26-58 48-58s50 24 50 58" fill="none" stroke="#b81c17" stroke-width="9" stroke-linecap="round"/>
    <path d="M294 314l-46-100c-3-7 5-14 11-8l52 94z" fill="#ffbe0b"/>
    <path d="M300 320l-20 12-22-14 20-14z" fill="#ffe066"/>
    <path d="M238 320l-14-4c-8-2-10-12-2-16l24-12" fill="none" stroke="#e0a800" stroke-width="8" stroke-linecap="round"/>
    <g transform="translate(92 260)">
      <path d="M0 0c10-10 26-10 36 0 8-10 24-10 32 0 12 2 16 18 4 26-8 6-20 2-28 8-10 4-24 2-30-6-6-8-4-20-14-28z" fill="#ff9f68"/>
      <circle cx="18" cy="12" r="3" fill="#fff" opacity="0.7"/><circle cx="44" cy="14" r="3" fill="#fff" opacity="0.7"/>
    </g>
    <g fill="#fff">
      <circle cx="288" cy="292" r="14" fill="#fff5d6"/>
      <circle cx="288" cy="292" r="6" fill="#f2c97e"/>
    </g>
    <path d="M74 288c8-8 20-8 28 0M314 250c10-10 24-10 34 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
`)

files['tren-madera.svg'] = wrap('red', 'Tren de madera con vagones', `
    <path d="M62 320h276" stroke="#b9824c" stroke-width="12" stroke-linecap="round"/>
    <path d="M78 308h30M124 308h30M170 308h30M216 308h30M262 308h30M308 308h22" stroke="#7a4a2c" stroke-width="6" stroke-linecap="round"/>
    <rect x="104" y="214" width="104" height="76" rx="12" fill="url(#red)"/>
    <rect x="118" y="228" width="40" height="34" rx="8" fill="#bfefff"/>
    <rect x="168" y="228" width="26" height="34" rx="8" fill="#bfefff"/>
    <rect x="222" y="242" width="58" height="48" rx="10" fill="url(#yellow)"/>
    <rect x="234" y="252" width="34" height="20" rx="6" fill="#fff3b8"/>
    <rect x="290" y="250" width="48" height="40" rx="10" fill="url(#blue)"/>
    <rect x="300" y="260" width="28" height="18" rx="5" fill="#c9efff"/>
    <circle cx="132" cy="296" r="20" fill="#3d2118"/>
    <circle cx="132" cy="296" r="9" fill="#d8d8dc"/>
    <circle cx="188" cy="296" r="20" fill="#3d2118"/>
    <circle cx="188" cy="296" r="9" fill="#d8d8dc"/>
    <circle cx="248" cy="296" r="18" fill="#3d2118"/>
    <circle cx="248" cy="296" r="8" fill="#d8d8dc"/>
    <circle cx="312" cy="296" r="18" fill="#3d2118"/>
    <circle cx="312" cy="296" r="8" fill="#d8d8dc"/>
    <rect x="150" y="196" width="24" height="30" rx="6" fill="#a95f29"/>
    <g fill="#fff" opacity="0.8">
      <circle cx="166" cy="172" r="14"/><circle cx="154" cy="146" r="10"/><circle cx="144" cy="126" r="6"/>
    </g>
    <rect x="96" y="286" width="120" height="10" rx="5" fill="#7a4a2c"/>
    <rect x="214" y="286" width="126" height="10" rx="5" fill="#7a4a2c"/>
`)

files['robot-explorador.svg'] = wrap('sky', 'Robot explorador con luces y sonidos', `
    <path d="M200 92v-24" stroke="#7d8b9a" stroke-width="8" stroke-linecap="round"/>
    <circle cx="200" cy="62" r="13" fill="#ffbe0b"/>
    <rect x="130" y="96" width="140" height="104" rx="30" fill="#dbe9f6"/>
    <rect x="130" y="96" width="140" height="104" rx="30" fill="none" stroke="#9bb6cc" stroke-width="5"/>
    <rect x="150" y="120" width="100" height="52" rx="18" fill="#2f4356"/>
    <circle cx="174" cy="144" r="12" fill="#7bdcff"/>
    <circle cx="226" cy="144" r="12" fill="#7bdcff"/>
    <circle cx="177" cy="141" r="4" fill="#fff"/>
    <circle cx="229" cy="141" r="4" fill="#fff"/>
    <circle cx="200" cy="180" r="8" fill="#ff4d4d"/>
    <rect x="150" y="216" width="100" height="86" rx="22" fill="#c9dbeb"/>
    <rect x="168" y="234" width="64" height="40" rx="12" fill="#fff"/>
    <circle cx="186" cy="254" r="7" fill="#ff4d4d"/>
    <circle cx="214" cy="254" r="7" fill="#41c777"/>
    <rect x="118" y="224" width="26" height="66" rx="13" fill="#9bb6cc"/>
    <rect x="256" y="224" width="26" height="66" rx="13" fill="#9bb6cc"/>
    <circle cx="118" cy="300" r="14" fill="#7d8b9a"/>
    <circle cx="282" cy="300" r="14" fill="#7d8b9a"/>
    <rect x="158" y="302" width="30" height="34" rx="10" fill="#7d8b9a"/>
    <rect x="212" y="302" width="30" height="34" rx="10" fill="#7d8b9a"/>
    <rect x="148" y="334" width="50" height="14" rx="7" fill="#2f4356"/>
    <rect x="202" y="334" width="50" height="14" rx="7" fill="#2f4356"/>
    <path d="M300 124l10 10M310 108v14M314 124h14" stroke="#ffbe0b" stroke-width="5" stroke-linecap="round"/>
    <path d="M92 164l-12 6M90 146l-14-4" stroke="#7bdcff" stroke-width="5" stroke-linecap="round"/>
`)

files['pista-canicas.svg'] = wrap('violet', 'Pista de canicas modular', `
    <path d="M88 156c56 0 56 74 112 74s56-74 112-74" fill="none" stroke="#b8a2e8" stroke-width="28" stroke-linecap="round"/>
    <path d="M88 156c56 0 56 74 112 74s56-74 112-74" fill="none" stroke="#7fc4f5" stroke-width="18" stroke-linecap="round"/>
    <path d="M88 156c56 0 56 74 112 74s56-74 112-74" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.45" stroke-dasharray="2 16"/>
    <path d="M78 146v-34M322 146v-34" stroke="#b8a2e8" stroke-width="10" stroke-linecap="round"/>
    <circle cx="96" cy="150" r="14" fill="#ff4d4d"/>
    <circle cx="146" cy="182" r="14" fill="#ffbe0b"/>
    <circle cx="200" cy="208" r="14" fill="#41c777"/>
    <circle cx="254" cy="182" r="14" fill="#ff7eb6"/>
    <circle cx="304" cy="150" r="14" fill="#3fa9f5"/>
    <path d="M110 270h180M128 270v54M272 270v54" stroke="#b8a2e8" stroke-width="10" stroke-linecap="round"/>
    <rect x="86" y="318" width="228" height="18" rx="9" fill="#d9c9ff"/>
    <rect x="96" y="330" width="208" height="8" rx="4" fill="#b8a2e8"/>
    <g fill="#fff" opacity="0.75">
      <circle cx="100" cy="132" r="5"/><circle cx="204" cy="178" r="5"/><circle cx="306" cy="128" r="5"/>
      <path d="M122 112l4 9 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z"/>
    </g>
`)

files['kit-arte.svg'] = wrap('rose', 'Kit de arte creativo con crayones y acuarelas', `
    <path d="M106 250c-26-36 4-84 48-84 10-28 54-38 76-14 30-6 52 26 40 48 22 22 12 58-18 62-16 24-52 22-64 4-18 14-50 6-56-16z" fill="#f7d6a8"/>
    <path d="M106 250c-26-36 4-84 48-84 10-28 54-38 76-14 30-6 52 26 40 48 22 22 12 58-18 62-16 24-52 22-64 4-18 14-50 6-56-16z" fill="none" stroke="#d8a05c" stroke-width="8"/>
    <circle cx="160" cy="202" r="20" fill="#ff4d4d"/>
    <circle cx="214" cy="184" r="20" fill="#ffbe0b"/>
    <circle cx="258" cy="224" r="20" fill="#3fa9f5"/>
    <circle cx="192" cy="252" r="20" fill="#41c777"/>
    <circle cx="150" cy="266" r="13" fill="#b06bff"/>
    <circle cx="152" cy="198" r="7" fill="#fff" opacity="0.55"/>
    <g transform="rotate(24 300 250)">
      <rect x="294" y="162" width="12" height="120" rx="6" fill="#b9824c"/>
      <rect x="291" y="274" width="18" height="24" rx="7" fill="#ff4d4d"/>
      <path d="M294 298h12l-6 22z" fill="#2f4356"/>
    </g>
    <g transform="rotate(-18 86 250)">
      <rect x="80" y="168" width="12" height="112" rx="6" fill="#7a4a2c"/>
      <rect x="77" y="270" width="18" height="24" rx="7" fill="#3fa9f5"/>
      <path d="M80 294h12l-6 20z" fill="#2f4356"/>
    </g>
    <g transform="translate(226 276) rotate(-12)">
      <rect x="0" y="0" width="76" height="14" rx="7" fill="#ff4d4d"/>
      <rect x="0" y="18" width="76" height="14" rx="7" fill="#ffbe0b"/>
      <rect x="0" y="36" width="76" height="14" rx="7" fill="#41c777"/>
    </g>
    <g fill="#fff" opacity="0.7">
      <circle cx="132" cy="148" r="5"/><circle cx="290" cy="128" r="5"/><circle cx="316" cy="300" r="4"/>
    </g>
`)

files['set-te-madera.svg'] = wrap('orange', 'Set de té de madera', `
    <ellipse cx="200" cy="318" rx="140" ry="20" fill="#f2c97e"/>
    <path d="M136 220h96l-10 78c-2 12-12 20-24 20h-28c-12 0-22-8-24-20z" fill="url(#red)"/>
    <rect x="146" y="206" width="76" height="22" rx="11" fill="#e52b25"/>
    <path d="M136 230c-30 0-36 40-8 48" fill="none" stroke="#b81c17" stroke-width="12" stroke-linecap="round"/>
    <path d="M232 230c30 0 36 40 8 48" fill="none" stroke="#b81c17" stroke-width="12" stroke-linecap="round"/>
    <path d="M222 198c-8 0-8-12 0-12s8 12 0 12z" fill="#ffd166"/>
    <path d="M184 228l32 32M216 228l-32 32" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.5"/>
    <g transform="translate(268 246)">
      <path d="M0 20h54v34c0 16-12 26-27 26S0 70 0 54z" fill="#fff"/>
      <path d="M0 20h54v10H0z" fill="#ffd166"/>
      <path d="M54 30c22 0 22 30 0 30" fill="none" stroke="#fff" stroke-width="8"/>
      <path d="M14 0c-6-10 6-16 0-26M32 0c-6-10 6-16 0-26" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
    </g>
    <ellipse cx="294" cy="312" rx="50" ry="12" fill="#fff"/>
    <ellipse cx="294" cy="286" rx="30" ry="16" fill="#ffd6e0"/>
    <ellipse cx="294" cy="280" rx="20" ry="12" fill="#ffbe0b"/>
    <path d="M180 204c-8-14 6-20 0-34M200 200c-8-14 6-20 0-34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
    <circle cx="110" cy="288" r="8" fill="#41c777"/>
    <circle cx="124" cy="306" r="6" fill="#3fa9f5"/>
`)

files['cometa-arcoiris.svg'] = wrap('sky', 'Cometa arcoíris para jugar al aire libre', `
    <path d="M200 66l86 92-86 96-86-96z" fill="#fff"/>
    <path d="M200 66l86 92-86 96z" fill="url(#red)"/>
    <path d="M114 158h172l-86 96z" fill="url(#yellow)"/>
    <path d="M200 66v188M114 158h172" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M200 254c-8 40 22 44 8 74s18 30 6 52" fill="none" stroke="#ff7eb6" stroke-width="5" stroke-linecap="round"/>
    <g fill="#3fa9f5">
      <path d="M206 286l24-12-8 24z"/><path d="M216 326l24-12-8 24z"/><path d="M224 358l22-10-8 22z"/>
    </g>
    <g fill="#fff" opacity="0.8">
      <ellipse cx="82" cy="108" rx="40" ry="18"/><ellipse cx="112" cy="96" rx="24" ry="15"/>
      <ellipse cx="310" cy="282" rx="36" ry="16"/><ellipse cx="286" cy="272" rx="22" ry="13"/>
      <ellipse cx="86" cy="298" rx="30" ry="14"/>
    </g>
    <circle cx="200" cy="160" r="14" fill="#fff" opacity="0.9"/>
    <path d="M194 160l5 5 9-10" fill="none" stroke="#ff4d4d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
`)

files['burbujas-magicas.svg'] = wrap('mint', 'Burbujas mágicas con varita gigante', `
    <rect x="148" y="196" width="104" height="132" rx="26" fill="#fff"/>
    <rect x="148" y="196" width="104" height="132" rx="26" fill="none" stroke="#7bdcff" stroke-width="6"/>
    <rect x="160" y="232" width="80" height="64" rx="14" fill="#c9f4ff"/>
    <path d="M170 280c12-20 22 14 34-8 10-18 18 6 26-6" fill="none" stroke="#3fa9f5" stroke-width="6" stroke-linecap="round"/>
    <rect x="162" y="164" width="76" height="40" rx="12" fill="url(#red)"/>
    <rect x="186" y="150" width="28" height="20" rx="8" fill="#b81c17"/>
    <g transform="rotate(24 278 170)">
      <rect x="272" y="86" width="12" height="118" rx="6" fill="#b06bff"/>
      <circle cx="278" cy="78" r="22" fill="none" stroke="#b06bff" stroke-width="6"/>
      <ellipse cx="278" cy="78" rx="26" ry="16" fill="none" stroke="#b06bff" stroke-width="5" transform="rotate(38 278 78)"/>
    </g>
    <g fill="#ffffff" stroke="#7bdcff" stroke-width="3">
      <circle cx="104" cy="150" r="30" opacity="0.82"/>
      <circle cx="152" cy="98" r="18" opacity="0.75"/>
      <circle cx="96" cy="234" r="14" opacity="0.7"/>
      <circle cx="316" cy="118" r="22" opacity="0.78"/>
      <circle cx="292" cy="252" r="12" opacity="0.7"/>
    </g>
    <g fill="#fff">
      <ellipse cx="96" cy="140" rx="11" ry="6" transform="rotate(-28 96 140)" opacity="0.9"/>
      <ellipse cx="146" cy="92" rx="6" ry="3.5" transform="rotate(-28 146 92)" opacity="0.9"/>
      <ellipse cx="310" cy="110" rx="8" ry="4.5" transform="rotate(-28 310 110)" opacity="0.9"/>
    </g>
    <g fill="#ffbe0b">
      <path d="M126 106l4 10 10 1-8 7 3 10-9-5-9 5 3-10-8-7 10-1z"/>
      <path d="M300 296l3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z"/>
    </g>
`)

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(join(outDir, name), svg, 'utf8')
}

console.log(`Generadas ${Object.keys(files).length} ilustraciones en ${outDir}`)
