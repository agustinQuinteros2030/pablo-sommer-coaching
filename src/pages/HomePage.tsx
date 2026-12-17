import { Link } from 'react-router'

import { Hero } from '../features/landing/components/Hero'

export function HomePage() {
  return (
    <>
      <Hero />

      <section
        id="sobre-mi"
        className="border-t border-border bg-surface px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">

          <h2 className="font-display text-4xl uppercase">
            Sobre mí
          </h2>

          <p className="mt-4 max-w-2xl text-muted">
            Soy Pablo Sommer, atleta, entrenador y campeón
            sudamericano de Streetlifting.
          </p>

        </div>
      </section>

      <section
        id="asesorias"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <h2 className="font-display text-4xl uppercase">
          Asesorías
        </h2>

        <p className="mt-4 max-w-2xl text-muted">
          Planificación individualizada de cuatro semanas,
          seguimiento por WhatsApp y videollamadas mensuales.
        </p>

        <Link
          to="/trabaja-conmigo"
          className="mt-8 inline-flex rounded-md bg-primary px-6 py-4 font-bold text-background hover:bg-primary-hover hover:text-white"
        >
          Trabajá conmigo
        </Link>

      </section>
    </>
  )
}