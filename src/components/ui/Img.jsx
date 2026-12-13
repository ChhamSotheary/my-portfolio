import { useState } from 'react'

const PLACEHOLDER =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect width=%22200%22 height=%22200%22 fill=%22%2311182f%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 fill=%22%236b7280%22 font-family=%22sans-serif%22 font-size=%2214%22%3EImage unavailable%3C/text%3E%3C/svg%3E'

function Img({ src, alt, className, fallback = PLACEHOLDER, ...props }) {
  const [failed, setFailed] = useState(false)

  const handleError = () => setFailed(true)

  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      className={className}
      onError={handleError}
      {...props}
    />
  )
}

export default Img
