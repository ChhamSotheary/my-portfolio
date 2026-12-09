function Button({
  href,
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  download,
  target,
  rel,
}) {
  const className = `custom-button ${variant === 'secondary' ? 'button-secondary' : ''}`

  if (href) {
    return (
      <a className={className} href={href} download={download} target={target} rel={rel}>
        {children}
      </a>
    )
  }

  return <button className={className} type={type} onClick={onClick}>{children}</button>
}

export default Button
