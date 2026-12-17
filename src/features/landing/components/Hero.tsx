import { Link } from 'react-router'
import { ArrowRight, Trophy } from 'lucide-react'

export function Hero() {
  return (
    <section className="overflow-hidden bg-background">

      <div className="mx-auto grid max-w-7xl items-center lg:grid-cols-2">

        {/* Contenido principal */}
        <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-20 lg:px-12">

          <p className="mb-3 text-sm font-bold tracking-[0.2em] text-primary uppercase sm:mb-5">
            Entrenamiento online
          </p>

          <h1 className="font-display text-[clamp(3.5rem,8vw,7rem)] leading-none uppercase">
            Pablo

            <span className="block text-primary">
              Sommer
            </span>
          </h1>

          <p className="mt-4 text-xl font-semibold sm:mt-6 sm:text-2xl">
            Powerlifting & Streetlifting
          </p>

          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Planificación individualizada y seguimiento cercano
            para desarrollar tu fuerza, desde tus primeros
            entrenamientos hasta la competición.
          </p>

          {/* Botones */}
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8 sm:gap-5">

            <Link
              to="/trabaja-conmigo"
              className="inline-flex items-center gap-3 rounded-sm bg-primary px-6 py-4 font-bold text-background transition-colors hover:bg-primary-hover hover:text-white"
            >
              Trabajá conmigo

              <ArrowRight
                size={20}
                aria-hidden="true"
              />
            </Link>

            <Link
              to="/#asesorias"
              className="text-sm font-semibold text-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              Conocé las asesorías
            </Link>

          </div>

          {/* Logro deportivo */}
          <div className="mt-6 flex items-center gap-3 border-l-2 border-primary pl-4 sm:mt-10">

            <Trophy
              size={22}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-sm font-medium text-muted">
               sub Campeón sudamericano de Streetlifting
            </p>

          </div>

        </div>

        {/* Fotografía */}
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[640px]">

          <img
            src="/images/hero/pablo-hero.webp"
            alt="Pablo Sommer sobre la barra durante una competición de Streetlifting"
            width={1004}
            height={1504}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[center_65%] lg:object-[center_80%]"
          />

          {/* Degradado vertical */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-background via-transparent to-background/20"
          />

          {/* Degradado horizontal para escritorio */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-linear-to-r from-background via-transparent to-transparent lg:block"
          />

        </div>

      </div>

    </section>
  )
}