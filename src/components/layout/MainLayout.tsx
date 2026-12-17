import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'


import { Footer } from './Footer'
import { Navbar } from '../ui/Navbar'

export function MainLayout() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])

  return (
    <div className="flex min-h-dvh flex-col">

      <Navbar key={key} />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />

    </div>
  )
}