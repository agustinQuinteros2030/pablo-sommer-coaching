import { Link } from 'react-router'
import { Logo } from '../ui/Logo'



export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">

      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <Link to="/">
            <Logo />
          </Link>

          <Link
            to="/#trabaja-conmigo"
            className="text-sm font-semibold text-foreground hover:text-primary"
          >
            Trabajá conmigo
          </Link>

        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted">

          <p>© {new Date().getFullYear()} Pablo Sommer</p>

          <Link
            to="/privacidad"
            className="hover:text-foreground"
          >
            Política de privacidad
          </Link>

        </div>

      </div>

    </footer>
  )
}