import { Link } from 'react-router'

export function HomePage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <h1 className="font-display text-6xl uppercase sm:text-8xl">
        Pablo <span className="text-primary">Sommer</span>
      </h1>

      <p className="mt-4 text-lg text-muted">
        Entrenamiento online de Powerlifting y Streetlifting.
      </p>

      <Link
        to="/trabaja-conmigo"
        className="mt-8 inline-flex rounded-md bg-primary px-6 py-4 font-bold text-background hover:bg-primary-hover hover:text-white"
      >
        Solicitar asesoría
      </Link>
    </section>
  )
}