import { Link } from 'react-router'

import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  CodeXml,
  Mail,
} from 'lucide-react'

import { Logo } from '../ui/Logo'

export function Footer() {
  return (
    <footer
      id="contacto"
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-8 sm:px-10 lg:px-12">

        {/* Contenido principal */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">

          {/* Marca personal */}
          <div className="reveal">

            <Link
              to="/#inicio"
              aria-label="Volver al inicio"
              className="inline-block transition-opacity duration-300 hover:opacity-80"
            >
              <Logo />
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-muted">
              Entrenamiento online de Powerlifting y
              Streetlifting. Planificación individualizada
              y seguimiento personalizado para alcanzar
              tus objetivos.
            </p>

            <Link
              to="/#trabaja-conmigo"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors duration-300 hover:text-primary-hover"
            >
              Trabajá conmigo

              <ArrowRight
                size={17}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-2"
              />
            </Link>

          </div>

          {/* Redes y contacto */}
          <div className="reveal">

            <h3 className="font-display text-2xl uppercase">
              Redes y{' '}
              <span className="text-primary">
                contacto
              </span>
            </h3>

            <div className="mt-5 h-0.5 w-10 bg-primary" />

            <div className="mt-6 space-y-4">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/pablo__sommer/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Pablo Sommer"
                className="group flex items-center gap-4 rounded-lg border border-border bg-background p-4 transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(255,57,70,0.08)] motion-safe:hover:-translate-y-1"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">

                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                    />

                    <circle
                      cx="12"
                      cy="12"
                      r="4"
                    />

                    <circle
                      cx="17.5"
                      cy="6.5"
                      r="0.5"
                    />
                  </svg>

                </div>

                <div className="min-w-0 flex-1">

                  <p className="text-xs font-medium text-muted">
                    Instagram
                  </p>

                  <p className="mt-1 text-sm font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                    @pablo__sommer
                  </p>

                </div>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-all duration-300 group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />

              </a>

              {/* Correo electrónico */}
              <a
                href="mailto:sommerpablo67@gmail.com"
                aria-label="Enviar un correo a Pablo Sommer"
                className="group flex items-center gap-4 rounded-lg border border-border bg-background p-4 transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(255,57,70,0.08)] motion-safe:hover:-translate-y-1"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">

                  <Mail
                    size={22}
                    aria-hidden="true"
                  />

                </div>

                <div className="min-w-0 flex-1">

                  <p className="text-xs font-medium text-muted">
                    Correo electrónico
                  </p>

                  <p className="mt-1 text-sm font-semibold break-all text-foreground transition-colors duration-300 group-hover:text-primary">
                    sommerpablo67@gmail.com
                  </p>

                </div>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-muted transition-all duration-300 group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />

              </a>

            </div>

          </div>

          {/* Desarrollo web */}
          <div className="reveal">

            <h3 className="font-display text-2xl uppercase">
              Desarrollo{' '}
              <span className="text-primary">
                web
              </span>
            </h3>

            <div className="mt-5 h-0.5 w-10 bg-primary" />

            <a
              href="https://github.com/agustinQuinteros2030"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver el perfil de GitHub de Agustín Quinteros"
              className="group mt-6 flex items-center gap-4 rounded-lg border border-border bg-background p-4 transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_20px_rgba(255,57,70,0.08)] motion-safe:hover:-translate-y-1"
            >

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">

                <CodeXml
                  size={24}
                  aria-hidden="true"
                />

              </div>

              <div className="min-w-0 flex-1">

                <p className="text-xs font-medium text-muted">
                  Web Developer
                </p>

                <p className="mt-1 text-sm font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                  Agustín Quinteros
                </p>

                <p className="mt-1 text-xs text-muted">
                  Ver perfil de GitHub
                </p>

              </div>

              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="shrink-0 text-muted transition-all duration-300 group-hover:text-primary motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />

            </a>

          </div>

        </div>

        {/* Separador */}
        <div className="mt-14 h-px w-full bg-border" />

        {/* Pie inferior */}
        <div className="mt-7 flex flex-col items-center justify-between gap-6 text-center text-sm text-muted md:flex-row md:text-left">

          <p>
            © {new Date().getFullYear()} Pablo Sommer Coaching.
            Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-6">

            <Link
              to="/privacidad"
              className="transition-colors duration-300 hover:text-primary"
            >
              Política de privacidad
            </Link>

            <Link
              to="/#inicio"
              aria-label="Volver al inicio"
              className="group flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-foreground transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white"
            >
              <ArrowUp
                size={19}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1"
              />
            </Link>

          </div>

        </div>

      </div>
    </footer>
  )
}