import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'

import { Navbar } from '../ui/Navbar'
import { Footer } from './Footer'

export function MainLayout() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const section = document.getElementById(hash.slice(1))

      section?.scrollIntoView({
        block: 'start',
      })

      return
    }

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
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