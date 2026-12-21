import { CoachingForm } from '../features/coaching/components/CoachingForm'

export function CoachingPage() {
  return (
    <section className="mx-auto grid max-w-7xl items-start gap-8 px-6 py-10 sm:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:px-12">
      <div>
        <h1 className="font-display text-5xl uppercase sm:text-7xl">
          Trabajá <span className="text-primary">conmigo</span>
        </h1>
        <p className="mt-5 max-w-md leading-relaxed text-muted">
          Contame cómo entrenás y qué querés lograr. Si todavía no conocés tus
          marcas, podés dejarlas en blanco.
        </p>
        <p className="mt-5 border-l-2 border-primary pl-4 text-sm text-muted">
          Podés revisar y copiar tu consulta. El envío a Pablo todavía no está
          habilitado.
        </p>
      </div>
      <CoachingForm />
    </section>
  )
}