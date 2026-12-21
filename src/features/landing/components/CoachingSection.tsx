import {
  CheckCircle2,
  Dumbbell,
  MessageCircle,
} from 'lucide-react'

import { CoachingForm } from '../../coaching/components/CoachingForm'

export function CoachingSection() {
  return (
    <section
      id="trabaja-conmigo"
      className="border-t border-border bg-background"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">

        {/* Presentación */}
        <div className="reveal lg:sticky lg:top-32">
          <p className="mb-4 text-sm font-bold tracking-[0.25em] text-primary uppercase">
            Empecemos a entrenar
          </p>

          <h2 className="font-display text-5xl leading-none uppercase sm:text-7xl">
            Trabajá
            <span className="block text-primary">
              conmigo
            </span>
          </h2>

          <p className="mt-7 text-lg leading-relaxed text-foreground">
            Todo empieza conociéndote un poco más.
          </p>

          <p className="mt-4 leading-relaxed text-muted">
            Contame cómo entrenás actualmente, cuáles son tus
            objetivos y qué te gustaría mejorar. Con esa
            información voy a poder conocer tu punto de partida
            y evaluar cómo podemos trabajar juntos.
          </p>

          <p className="mt-4 leading-relaxed text-muted">
            No importa si recién estás empezando o si ya tenés
            experiencia compitiendo. Cada proceso es diferente.
          </p>

          <div className="mt-9 space-y-5">

            <div className="flex items-center gap-4">
              <Dumbbell
                size={23}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />

              <span className="text-sm font-medium">
                Entrenamiento adaptado a tu nivel
              </span>
            </div>

            <div className="flex items-center gap-4">
              <MessageCircle
                size={23}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />

              <span className="text-sm font-medium">
                Comunicación directa conmigo
              </span>
            </div>

            <div className="flex items-center gap-4">
              <CheckCircle2
                size={23}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />

              <span className="text-sm font-medium">
                Seguimiento personalizado
              </span>
            </div>

          </div>
        </div>

        {/* Formulario */}
        <CoachingForm />

      </div>
    </section>
  )
}