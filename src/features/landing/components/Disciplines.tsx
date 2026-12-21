import powerliftingImage from '../../../assets/photos/powerlifting.jpg'
import streetliftingImage from '../../../assets/photos/streetlifting.jpg'

export function Disciplines() {
  return (
    <section
      id="disciplinas"
      className="overflow-hidden bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-12">

        <div className="reveal">
          <p className="mb-4 text-sm font-bold tracking-[0.25em] text-primary uppercase">
            Elegí tu camino
          </p>

          <h2 className="font-display text-5xl leading-none uppercase sm:text-7xl">
            Disciplinas
          </h2>

          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Entrenamiento de fuerza adaptado a tu experiencia,
            tus objetivos y la disciplina que más te apasiona.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">

          {/* Powerlifting */}
          <article className="reveal group relative isolate min-h-[450px] overflow-hidden rounded-md border border-border sm:min-h-[550px]">

            <img
              src={powerliftingImage}
              alt="Pablo Sommer realizando una sentadilla en competición"
              loading="lazy"
              decoding="async"
              width={1600}
              height={1066}
              className="absolute inset-0 -z-20 h-full w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <div className="mb-5 h-1 w-12 bg-primary motion-safe:transition-all motion-safe:duration-500 motion-safe:group-hover:w-24" />

              <h3 className="font-display text-4xl uppercase sm:text-5xl">
                Powerlifting
              </h3>

              <p className="mt-4 leading-relaxed text-zinc-300">
                Desarrollá tu fuerza máxima y mejorá la técnica
                de tus levantamientos mediante una planificación
                progresiva e individualizada.
              </p>

              <p className="mt-5 text-sm font-semibold text-primary">
                Sentadilla · Press de banca · Peso muerto
              </p>
            </div>
          </article>

          {/* Streetlifting */}
          <article className="reveal group relative isolate min-h-[450px] overflow-hidden rounded-md border border-border sm:min-h-[550px]">

            <img
              src={streetliftingImage}
              alt="Pablo Sommer realizando una prueba de Streetlifting"
              loading="lazy"
              decoding="async"
              width={1004}
              height={1504}
              className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_37%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110"
            />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <div className="mb-5 h-1 w-12 bg-primary motion-safe:transition-all motion-safe:duration-500 motion-safe:group-hover:w-24" />

              <h3 className="font-display text-4xl uppercase sm:text-5xl">
                Streetlifting
              </h3>

              <p className="mt-4 leading-relaxed text-zinc-300">
                Potenciá tu fuerza relativa, mejorá el control
                corporal y progresá en los movimientos con lastre
                mediante un entrenamiento específico.
              </p>

              <p className="mt-5 text-sm font-semibold text-primary">
                Muscle-up · Dominadas · Fondos · Sentadilla
              </p>
            </div>
          </article>

        </div>
      </div>
    </section>
  )
}