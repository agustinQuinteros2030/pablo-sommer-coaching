import { Link, Outlet } from 'react-router'

export function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border">
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5"
        >
          <Link to="/" className="font-display text-2xl uppercase">
            Pablo <span className="text-primary">Sommer</span>
          </Link>

          <Link
            to="/trabaja-conmigo"
            className="rounded-md bg-primary px-4 py-3 text-sm font-bold text-background hover:bg-primary-hover hover:text-white"
          >
            Trabajá conmigo
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} Pablo Sommer</p>

          <Link
            to="/privacidad"
            className="hover:text-foreground"
          >
            Privacidad
          </Link>
        </div>
      </footer>
    </div>
  )
}