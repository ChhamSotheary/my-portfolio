function Button({
  className,
  href,
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  download,
  target,
  rel,
}) {
  const baseClass = `custom-button ${variant === 'secondary' ? 'button-secondary' : ''}`
  const combinedClass = className ? `${baseClass} ${className}` : baseClass

  if (href) {
    return (
      <a className={combinedClass} href={href} download={download} target={target} rel={rel}>
        {children}
      </a>
    )
  }

  return <button className={combinedClass} type={type} onClick={onClick}>{children}</button>
}

export default Button
