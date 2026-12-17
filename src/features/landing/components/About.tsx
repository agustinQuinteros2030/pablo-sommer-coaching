import { Link } from 'react-router'
import { ArrowRight, Trophy } from 'lucide-react'

export function About() {
  return (
    <section
      id="sobre-mi"
      className="border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">

        {/* Presentación */}
        <div className="lg:order-2">

          <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl">
            Sobre <span className="text-primary">mí</span>
          </h2>

          <p className="mt-6 text-xl leading-relaxed font-semibold">
            Soy Pablo Sommer, atleta y entrenador de
            Powerlifting y Streetlifting.
          </p>

          <div className="mt-5 space-y-4 leading-relaxed text-muted">

            <p>
              Diseño cada planificación según tu experiencia,
              tus objetivos y el tiempo que tenés para entrenar.
              Mi experiencia competitiva orienta la forma en
              que te acompaño.
            </p>

            <p>
              Si estás dando tus primeros pasos, querés mejorar
              tus marcas o prepararte para competir, vamos a
              trabajar juntos.
            </p>

          </div>

          {/* Trayectoria deportiva */}
          <div className="mt-8 flex items-start gap-4 border-t border-border pt-6">

            <Trophy
              size={28}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <div>
              <p className="font-bold text-foreground">
                Subcampeón sudamericano de Streetlifting
              </p>

              <p className="mt-1 text-sm text-muted">
                Competición en Chile
              </p>
            </div>

          </div>

          <Link
            to="/#asesorias"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            Conocé cómo trabajo

            <ArrowRight
              size={20}
              aria-hidden="true"
            />
          </Link>

        </div>

        {/* Fotografía */}
        <div className="overflow-hidden border-l-4 border-primary lg:order-1">

          <img
            src="/images/about/pablo-about.webp"
            alt="Pablo Sommer preparándose en la barra durante una competición de Streetlifting"
            width={1004}
            height={1504}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-center"
          />

        </div>

      </div>
    </section>
  )
}