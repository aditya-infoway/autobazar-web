import { useState, useEffect } from 'react'
import { VEHICLE_IMAGE_FALLBACK } from '../../utils/images'

/**
 * Vehicle / listing image with error fallback and consistent object-fit.
 */
export default function SafeImage({
  src,
  alt = '',
  className = '',
  fallbackSrc = VEHICLE_IMAGE_FALLBACK,
  loading = 'lazy',
  ...rest
}) {
  const [current, setCurrent] = useState(src)

  useEffect(() => {
    setCurrent(src)
  }, [src])

  return (
    <img
      {...rest}
      src={current}
      alt={alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={() => {
        if (current !== fallbackSrc) setCurrent(fallbackSrc)
      }}
    />
  )
}
