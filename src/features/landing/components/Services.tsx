import { Link } from 'react-router'

import {
  ArrowRight,
  ClipboardList,
  Camera,
  MessageCircle,
  Video,
} from 'lucide-react'

const services = [
  {
    icon: ClipboardList,
    title: 'Planificación individualizada',
    description:
      'Bloques de entrenamiento de cuatro semanas diseñados según tus objetivos, experiencia y disponibilidad, combinando ejercicios básicos y accesorios.',
  },
  {
    icon: Camera,
    title: 'Análisis técnico',
    description:
      'Enviame videos de tus entrenamientos para recibir correcciones personalizadas, mejorar tu ejecución y optimizar cada levantamiento.',
  },
  {
    icon: MessageCircle,
    title: 'Seguimiento por WhatsApp',
    description:
      'Un grupo privado para compartir tus entrenamientos, resolver dudas y mantener una comunicación cercana durante todo el proceso.',
  },
  {
    icon: Video,
    title: 'Videollamada mensual',
    description:
      'Un encuentro para analizar tu progreso, conversar sobre tus sensaciones, resolver dudas y definir los próximos objetivos.',
  },
]

export function Services() {
  return (
    <section
      id="asesorias"
      className="overflow-hidden border-y border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-12">

        {/* Encabezado */}
        <div className="reveal">
          <p className="mb-4 text-sm font-bold tracking-[0.25em] text-primary uppercase">
            Asesorías online
          </p>

          <h2 className="font-display text-5xl leading-none uppercase sm:text-7xl">
            ¿Qué incluye{' '}
            <span className="text-primary">
              la asesoría?
            </span>
          </h2>

          <p className="mt-5 max-w-2xl leading-relaxed text-muted">
            Una planificación pensada para vos, con seguimiento
            personalizado en cada etapa de tu entrenamiento.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="service-card reveal group rounded-md border border-border bg-background p-7"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-md bg-primary/10 transition-colors duration-300 group-hover:bg-primary">
                <Icon
                  size={28}
                  aria-hidden="true"
                  className="text-primary transition-colors duration-300 group-hover:text-white"
                />
              </div>

              <h3 className="mt-7 font-display text-2xl leading-tight uppercase transition-colors duration-300 group-hover:text-primary">
                {title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* Botón */}
        <div className="reveal mt-12 flex justify-center">
          <Link
            to="/#trabaja-conmigo"
            className="group inline-flex items-center gap-4 rounded-sm bg-primary px-8 py-4 font-bold text-background transition-all duration-300 hover:bg-[#ff5963] hover:shadow-[0_0_30px_rgba(255,57,70,0.3)] motion-safe:hover:scale-105"
          >
            Trabajá conmigo

            <ArrowRight
              size={21}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-2"
            />
          </Link>
        </div>

      </div>
    </section>
  )
}