import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { PageLoader } from '../ui/PageLoader.jsx'
import { StoreFooter } from './StoreFooter.jsx'
import { StoreHeader } from './StoreHeader.jsx'

export function AppShell() {
  const location = useLocation()
  const mainRef = useRef(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    window.scrollTo(0, 0)

    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    mainRef.current?.focus({ preventScroll: true })
  }, [location.pathname])

  return (
    <div className="ts-app">
      <a
        className="ts-skip-link"
        href="#app"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('app')?.focus()
        }}
      >
        Saltar al contenido
      </a>
      <StoreHeader />
      <main id="app" className="ts-main" tabIndex={-1} ref={mainRef}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <StoreFooter />
    </div>
  )
}
