import { Plus } from 'lucide-react'

const questions = [
  {
    question: '¿Puedo empezar si nunca competí?',
    answer:
      'Sí. Si recién empezás, trabajamos la técnica y armamos una rutina que puedas sostener. Si ya competís, planificamos en función de tu próxima fecha y las marcas que querés mejorar.',
  },
  {
    question: '¿Cuántos días por semana tengo que entrenar?',
    answer:
      'Contame cuántos días tenés disponibles y cuánto tiempo podés dedicarle a cada sesión. Con eso armamos tu bloque de cuatro semanas.',
  },
  {
    question: '¿Cómo revisamos mi técnica a distancia?',
    answer:
      'Me mandás los videos de tus series por el grupo privado de WhatsApp. Te marco qué ajustar y en qué enfocarte la próxima vez que hagas ese ejercicio.',
  },
  {
    question: '¿En qué horarios respondés consultas?',
    answer:
      'Lunes y viernes de 14 a 18, martes de 10:30 a 14 y sábados de 10:30 a 13 (hora argentina). Podés escribirme cuando entrenes y reviso tus mensajes y videos en esos horarios.',
  },
  {
    question: '¿Para qué sirve la videollamada mensual?',
    answer:
      'Repasamos cómo te fue con las cargas, qué ejercicios te costaron y qué cambios conviene hacer para el próximo bloque.',
  },
]

export function FAQ() {
  return (
    <section
      id="preguntas"
      className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-[2fr_3fr] lg:px-12"
    >
      <h2 className="font-display text-5xl uppercase sm:text-6xl">
        Preguntas
        <span className="block text-primary">
          frecuentes
        </span>
      </h2>

      <div className="divide-y divide-border border-y border-border">
        {questions.map(({ question, answer }) => (
          <details
            key={question}
            name="faq"
            className="group"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold hover:text-primary [&::-webkit-details-marker]:hidden">

              {question}

              <Plus
                aria-hidden="true"
                className="shrink-0 text-primary group-open:rotate-45 motion-safe:transition-transform"
              />

            </summary>

            <p className="pb-6 leading-relaxed text-muted">
              {answer}
            </p>

          </details>
        ))}
      </div>
    </section>
  )
}