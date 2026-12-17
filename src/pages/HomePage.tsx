import { Link } from 'react-router'

import { Hero } from '../features/landing/components/Hero'
import { About } from '../features/landing/components/About'

export function HomePage() {
  return (
    <>
      <Hero />

      <About />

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