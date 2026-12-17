import { Link } from 'react-router'

export function CoachingPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-5xl uppercase sm:text-6xl">
        Trabajá <span className="text-primary">conmigo</span>
      </h1>

      <p className="mt-6 leading-relaxed text-muted">
        Próximamente podrás completar tu solicitud de asesoría.
      </p>

      <Link
        to="/"
        className="mt-8 inline-block text-primary underline"
      >
        Volver al inicio
      </Link>
    </section>
  )
}