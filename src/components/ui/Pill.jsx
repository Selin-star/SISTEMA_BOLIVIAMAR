const toneMap = {
  warn: 'warn',
  warning: 'warn',
  ok: 'ok',
  success: 'ok',
  info: 'info',
  sky: 'sky',
  mint: 'mint',
  lemon: 'lemon',
  violet: 'violet',
  red: 'red',
  danger: 'red',
  neutral: 'neutral',
}

export function Pill({ tone = 'neutral', children, className = '' }) {
  return (
    <span className={`ts-pill ts-pill-${toneMap[tone] || 'neutral'}${className ? ` ${className}` : ''}`}>
      {children}
    </span>
  )
}
