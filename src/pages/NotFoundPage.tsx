import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="font-display text-8xl text-primary">
        404
      </p>

      <h1 className="mt-4 font-display text-4xl uppercase">
        Página no encontrada
      </h1>

      <Link
        to="/"
        className="mt-8 inline-block rounded-md bg-primary px-6 py-4 font-bold text-background hover:bg-primary-hover hover:text-white"
      >
        Volver al inicio
      </Link>
    </section>
  )
}