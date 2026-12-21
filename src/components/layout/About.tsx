import { Link } from 'react-router'
import { ArrowRight, Trophy } from 'lucide-react'

import aboutImage from '../../../assets/photos/pablo-about.jpg'

export function About() {
  return (
    <section
      id="sobre-mi"
      className="overflow-hidden border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">

        {/* Imagen */}
        <div className="reveal group relative">

          <div className="absolute -bottom-3 -left-3 h-2/3 w-2/3 border-b-4 border-l-4 border-primary" />

          <div className="relative overflow-hidden rounded-sm">
            <img
              src={aboutImage}
              alt="Pablo Sommer concentrado antes de competir en Streetlifting"
              width={1004}
              height={1504}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

        </div>

        {/* Información */}
        <div className="reveal">

          <p className="mb-4 text-sm font-bold tracking-[0.25em] text-primary uppercase">
            Conocé a tu entrenador
          </p>

          <h2 className="font-display text-5xl leading-none uppercase sm:text-7xl">
            Sobre <span className="text-primary">mí</span>
          </h2>

          <p className="mt-7 text-xl leading-relaxed font-semibold">
            Soy Pablo Sommer, atleta y entrenador de Powerlifting
            y Streetlifting.
          </p>

          <div className="mt-6 space-y-5 leading-relaxed text-muted">

            <p>
              Me apasiona el entrenamiento de fuerza y todo lo
              que hay detrás de cada nueva marca. La constancia,
              la disciplina y esas pequeñas mejoras que terminan
              haciendo una gran diferencia.
            </p>

            <p>
              Entiendo lo que significa prepararse para una
              competencia, atravesar un estancamiento o terminar
              un entrenamiento con la sensación de que podrías
              haber dado un poco más.
            </p>

            <p>
              Por eso, antes de armar tu planificación, quiero
              conocerte. Saber cómo entrenás, cómo organizás tu
              semana, qué te motiva y cuáles son tus objetivos.
            </p>

            <p>
              Vamos a analizar tus levantamientos, trabajar sobre
              tu técnica y ajustar cada etapa del entrenamiento
              según tu rendimiento y tus sensaciones.
            </p>

            <p>
              Tanto si estás buscando tu primer muscle-up como
              si querés superar tus marcas o prepararte para
              competir, quiero acompañarte y que disfrutes
              de todo el proceso.
            </p>

          </div>

          {/* Logro deportivo */}
          <div className="mt-8 flex items-center gap-5 border-y border-border py-6">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-primary/10">
              <Trophy
                size={30}
                className="text-primary"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="font-bold text-foreground">
                Subcampeón sudamericano de Streetlifting
              </p>

              <p className="mt-1 text-sm text-muted">
                Final Rep · Chile · 26 de julio
              </p>
            </div>

          </div>

          <Link
            to="/#asesorias"
            className="group mt-8 inline-flex items-center gap-3 font-bold text-primary transition-colors hover:text-primary-hover"
          >
            Conocé cómo trabajo

            <ArrowRight
              size={20}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-2"
            />
          </Link>

        </div>

      </div>
    </section>
  )
}