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
      'Bloques de cuatro semanas diseñados según tus objetivos, nivel y disponibilidad, con ejercicios básicos y accesorios.',
  },
  {
    icon: Camera,
    title: 'Análisis técnico',
    description:
      'Enviame videos de tus entrenamientos para recibir correcciones y mejorar la ejecución de cada ejercicio.',
  },
  {
    icon: MessageCircle,
    title: 'Seguimiento por WhatsApp',
    description:
      'Un grupo privado para compartir tus videos, consultas y sensaciones durante la planificación.',
  },
  {
    icon: Video,
    title: 'Videollamada mensual',
    description:
      'Un encuentro para revisar tu progreso, resolver dudas y definir cómo seguimos trabajando.',
  },
]

export function Services() {
  return (
    <section
      id="asesorias"
      className="border-y border-border bg-surface"
    >

      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24 lg:px-12">

        <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl">
          ¿Qué incluye{' '}
          <span className="text-primary">la asesoría?</span>
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Una planificación pensada para vos, con seguimiento
          de cada etapa del proceso.
        </p>

        <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">

          {services.map(({ icon: Icon, title, description }) => (

            <article
              key={title}
              className="bg-background p-6 sm:p-7"
            >

              <Icon
                size={30}
                className="text-primary"
                aria-hidden="true"
              />

              <h3 className="mt-5 font-display text-2xl leading-tight uppercase">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {description}
              </p>

            </article>

          ))}

        </div>

        <div className="mt-10">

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

        </div>

      </div>

    </section>
  )
}