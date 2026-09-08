import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

const LOADER_ASSET = '/img/vehicles/favicon.png'

export default function RouteLoader() {
  const { pathname, search, hash } = useLocation()
  const [show, setShow] = useState(false)
  const hideTimer = useRef(null)
  const showTimer = useRef(null)

  useEffect(() => {
    // Clear previous timers
    if (showTimer.current) window.clearTimeout(showTimer.current)
    if (hideTimer.current) window.clearTimeout(hideTimer.current)

    // Small delay so instant route changes don't flash
    showTimer.current = window.setTimeout(() => setShow(true), 120)

    // Auto-hide shortly after; route changes are synchronous in this app
    hideTimer.current = window.setTimeout(() => setShow(false), 650)

    return () => {
      if (showTimer.current) window.clearTimeout(showTimer.current)
      if (hideTimer.current) window.clearTimeout(hideTimer.current)
    }
  }, [pathname, search, hash])

  return (
    <>
      <div
        className={`fixed inset-0 z-[190] pointer-events-none transition-opacity duration-200 ${
          show ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        <div className="grid h-full w-full place-items-center">
          <div className="relative h-14 w-14">
            <div className="absolute inset-0 rounded-full border-[3px] border-slate-300/35 border-t-primary-blue border-r-primary-red animate-spin [animation-duration:900ms] drop-shadow-[0_10px_22px_rgba(15,23,42,0.18)]" />
            <div className="absolute inset-[6px] rounded-full bg-white/35 backdrop-blur-md" />
            <img
              src={LOADER_ASSET}
              alt=""
              className="absolute inset-0 m-auto h-7 w-7 object-contain"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </>
  )
}

