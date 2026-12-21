import { useEffect, useRef, useState } from 'react'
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
  const navbarRef = useRef<HTMLElement>(null)

  // Cerrar menú
  function closeMenu() {
    setIsOpen(false)
  }

  // Cerrar al hacer clic fuera del menú
  useEffect(() => {
    if (!isOpen) return

    function handleClickOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener(
      'pointerdown',
      handleClickOutside,
    )

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleClickOutside,
      )
    }
  }, [isOpen])

  // Cerrar menú al cambiar a escritorio
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(min-width: 1024px)',
    )

    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsOpen(false)
      }
    }

    mediaQuery.addEventListener(
      'change',
      handleResize,
    )

    return () => {
      mediaQuery.removeEventListener(
        'change',
        handleResize,
      )
    }
  }, [])

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          closeMenu()
          menuButton.current?.focus()
        }
      }}
    >
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10"
      >

        {/* Logo */}
        <Link
          to="/#inicio"
          onClick={closeMenu}
          aria-label="Pablo Sommer Coaching - Inicio"
          className="shrink-0"
        >
          <Logo />
        </Link>

        {/* Botón del menú móvil */}
        <button
          ref={menuButton}
          type="button"
          aria-label={
            isOpen ? 'Cerrar menú' : 'Abrir menú'
          }
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border text-foreground transition-all duration-300 hover:border-primary hover:text-primary aria-expanded:border-primary aria-expanded:text-primary lg:hidden"
        >
          {isOpen ? (
            <X
              size={25}
              aria-hidden="true"
            />
          ) : (
            <Menu
              size={25}
              aria-hidden="true"
            />
          )}
        </button>

        {/* Menú de navegación */}
        <ul
          id="main-navigation"
          className={`
            ${isOpen ? 'flex' : 'hidden'}
            absolute inset-x-0 top-full
            max-h-[calc(100dvh-5rem)]
            flex-col gap-1
            overflow-y-auto overscroll-contain
            border-b border-border
            bg-background px-6 py-5
            shadow-2xl
            motion-safe:animate-[fadeUp_0.25s_ease-out]
            lg:static
            lg:flex
            lg:max-h-none
            lg:flex-row
            lg:items-center
            lg:gap-5
            lg:overflow-visible
            lg:border-0
            lg:bg-transparent
            lg:p-0
            lg:shadow-none
            lg:animate-none
            xl:gap-7
          `}
        >

          {/* Enlaces */}
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={closeMenu}
                className="
                  group relative block
                  border-b border-border/50
                  py-4 text-base font-semibold
                  whitespace-nowrap text-muted
                  transition-colors duration-300
                  hover:text-foreground
                  lg:border-0 lg:py-2 lg:text-sm
                "
              >
                {link.label}

                {/* Subrayado animado */}
                <span
                  aria-hidden="true"
                  className="
                    absolute bottom-0 left-0
                    hidden h-0.5 w-full
                    origin-left scale-x-0
                    bg-primary
                    motion-safe:transition-transform
                    motion-safe:duration-300
                    group-hover:scale-x-100
                    lg:block
                  "
                />
              </Link>
            </li>
          ))}

          {/* Botón principal */}
          <li className="mt-4 lg:mt-0">
            <Link
              to="/#trabaja-conmigo"
              onClick={closeMenu}
              className="
                block rounded-md
                bg-primary px-5 py-3.5
                text-center text-sm font-bold
                whitespace-nowrap text-background
                transition-all duration-300
                hover:bg-[#ff5963]
                hover:shadow-[0_0_25px_rgba(255,57,70,0.25)]
                motion-safe:hover:scale-105
                lg:py-3
              "
            >
              Trabajá conmigo
            </Link>
          </li>

        </ul>

      </nav>
    </header>
  )
}