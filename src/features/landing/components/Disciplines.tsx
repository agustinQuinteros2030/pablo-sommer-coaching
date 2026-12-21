export function Disciplines() {
  return (
    <section id="disciplinas" className="bg-background">

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24 lg:px-12">

        <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl">
          Disciplinas
        </h2>

        <p className="mt-4 max-w-xl leading-relaxed text-muted">
          Entrenamiento de fuerza adaptado a tu disciplina,
          tu experiencia y tus objetivos.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {/* Powerlifting */}
          <article className="group overflow-hidden border border-border bg-surface">

            <div className="overflow-hidden">

              <img
                src="/images/disciplines/powerlifting.webp"
                alt="Pablo Sommer realizando una sentadilla en competición"
                width={1600}
                height={1066}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
              />

            </div>

            <div className="border-t-2 border-primary p-6 sm:p-8">

              <h3 className="font-display text-4xl uppercase sm:text-5xl">
                Powerlifting
              </h3>

              <p className="mt-4 leading-relaxed text-muted">
                Desarrollá tu fuerza máxima en sentadilla,
                press de banca y peso muerto mediante
                una planificación progresiva.
              </p>

              <p className="mt-6 text-sm font-semibold text-primary">
                Fuerza máxima · Técnica · Preparación competitiva
              </p>

            </div>

          </article>

          {/* Streetlifting */}
          <article className="group overflow-hidden border border-border bg-surface">

            <div className="overflow-hidden">

              <img
                src="/images/disciplines/streetlifting.webp"
                alt="Pablo Sommer agarrado a la barra con un cinturón de lastre"
                width={1004}
                height={1504}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-[center_37%] transition-transform duration-500 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
              />

            </div>

            <div className="border-t-2 border-primary p-6 sm:p-8">

              <h3 className="font-display text-4xl uppercase sm:text-5xl">
                Streetlifting
              </h3>

              <p className="mt-4 leading-relaxed text-muted">
                Mejorá tu rendimiento en dominadas, fondos y
                otros ejercicios de fuerza con lastre mediante
                progresiones individualizadas.
              </p>

              <p className="mt-6 text-sm font-semibold text-primary">
                Fuerza relativa · Técnica · Preparación competitiva
              </p>

            </div>

          </article>

        </div>

      </div>

    </section>
  )
}