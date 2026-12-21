import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo'


const links = [
  {
    label: 'Inicio',
    to: '/#inicio',
  },
  {
    label: 'Sobre mí',
    to: '/#sobre-mi',
  },
  {
    label: 'Disciplinas',
    to: '/#disciplinas',
  },
  {
    label: 'Asesorías',
    to: '/#asesorias',
  },
  {
    label: 'Preguntas',
    to: '/#preguntas',
  },
  {
    label: 'Contacto',
    to: '/#contacto',
  },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6"
      >
        <Link to="/" onClick={() => setIsOpen(false)}>
          <Logo />
        </Link>

        {/* Botón del menú móvil */}
        <button
          ref={menuButton}
          type="button"
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-md border border-border p-2 md:hidden"
        >
          {isOpen ? (
            <X aria-hidden="true" />
          ) : (
            <Menu aria-hidden="true" />
          )}
        </button>

        {/* Navegación */}
        <ul
          id="main-navigation"
          className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-5 border-b border-border bg-background p-6 md:static md:flex md:flex-row md:items-center md:gap-5 md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-semibold whitespace-nowrap text-muted transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li>
            <Link
              to="/#trabaja-conmigo"
              onClick={() => setIsOpen(false)}
              className="block rounded-sm bg-primary px-5 py-3 text-center text-sm font-bold whitespace-nowrap text-background transition-colors hover:bg-primary-hover hover:text-white"
            >
              Trabajá conmigo
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}