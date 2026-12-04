import { useEffect, useState } from 'react'

const NAVIGATE_EVENT = 'portfolio:navigate'

function readLocation() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  return {
    pathname,
    hash: window.location.hash,
  }
}

export function useLocation() {
  const [location, setLocation] = useState(readLocation)

  useEffect(() => {
    const sync = () => setLocation(readLocation())

    window.addEventListener('popstate', sync)
    window.addEventListener(NAVIGATE_EVENT, sync)

    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener(NAVIGATE_EVENT, sync)
    }
  }, [])

  return location
}

export function navigate(to, { replace = false } = {}) {
  const url = new URL(to, window.location.origin)
  const next = `${url.pathname}${url.search}${url.hash}`

  if (replace) {
    window.history.replaceState(null, '', next)
  } else {
    window.history.pushState(null, '', next)
  }

  window.dispatchEvent(new Event(NAVIGATE_EVENT))
}
