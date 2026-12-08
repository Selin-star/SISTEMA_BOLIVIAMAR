import { Link } from 'react-router-dom'

const variants = {
  primary: 'ts-btn ts-btn-primary',
  purple: 'ts-btn ts-btn-primary',
  light: 'ts-btn ts-btn-light',
  outlinePrimary: 'ts-btn ts-btn-outline',
  outlinePurple: 'ts-btn ts-btn-outline',
  outline: 'ts-btn ts-btn-outline',
  danger: 'ts-btn ts-btn-danger',
  ghost: 'ts-btn ts-btn-ghost',
  small: 'ts-btn ts-btn-sm',
  smallDanger: 'ts-btn ts-btn-sm ts-btn-danger-ghost',
}

export function Button({
  to,
  href,
  variant = 'primary',
  size,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const sizeClass = size === 'small' ? 'ts-btn-sm' : size === 'large' ? 'ts-btn-lg' : ''
  const classes = [variants[variant] || variants.primary, sizeClass, className]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
