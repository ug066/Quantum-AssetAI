import Link from 'next/link'
import { ArrowRight } from './Icons.jsx'

export default function Button({
  to,
  href,
  variant = 'cta',
  size,
  icon = false,
  block = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'btn',
    variant === 'cta' ? 'btn-cta' : `btn-${variant}`,
    size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : '',
    block ? 'btn-block' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      <span className="btn-label">{children}</span>
      {icon && <ArrowRight style={{ position: 'relative', zIndex: 2 }} />}
    </>
  )

  if (to) {
    return (
      <Link href={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
