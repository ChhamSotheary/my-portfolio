import { useEffect, useCallback, useRef } from 'react'

function Modal({
  isOpen,
  onClose,
  title,
  children,
}) {
  const overlayRef = useRef(null)
  const contentRef = useRef(null)
  const previousActiveElement = useRef(document.activeElement)

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    },
    [onClose],
  )

  const handleOverlayClick = useCallback(
    (event) => {
      if (event.target === overlayRef.current) {
        onClose()
      }
    },
    [onClose],
  )

  useEffect(() => {
    if (!isOpen) return

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    const content = contentRef.current
    const lastActive = previousActiveElement.current
    if (content) {
      content.focus()
    }

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
      lastActive?.focus?.()
    }
  }, [isOpen, handleKeyDown])

  if (!isOpen) return null

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-container" ref={contentRef} tabIndex={-1}>
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <span aria-hidden="true">×</span>
          <span className="sr-only">Close</span>
        </button>

        <header className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {title}
          </h2>
        </header>

        <div className="modal-body">{children}</div>
      </div>
    </div>
  )
}

export default Modal
