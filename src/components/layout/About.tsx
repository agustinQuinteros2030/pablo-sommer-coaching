export function About() {
  return (
    <section
      id="sobre-mi"
      className="bg-background px-6 py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <img
          src="/images/about/pablo.webp"
          alt="Pablo Sommer compitiendo"
          className="w-full rounded-lg object-cover"
        />

        <div>
          <h2 className="font-display text-5xl uppercase">
            Sobre <span className="text-primary">mí</span>
          </h2>

          <p className="mt-6 leading-relaxed text-muted">
            Soy Pablo Sommer, atleta y entrenador de
            Powerlifting y Streetlifting.
          </p>
        </div>
      </div>
    </section>
  )
}