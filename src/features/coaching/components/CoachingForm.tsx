import { useEffect, useRef, useState } from 'react'
import { useBlocker } from 'react-router'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Copy,
  LoaderCircle,
  Send,
} from 'lucide-react'

import {
  coachingSchema,
  levels,
  sports,
  type CoachingData,
} from '../schemas/coaching.schemas'

// Configuración
const enabled = import.meta.env.VITE_COACHING_ENABLED === 'true'

// Pasos del formulario
const stages = [
  'Tus datos',
  'Entrenamiento',
  'Objetivos',
  'Revisá tu consulta',
]

const descriptions = [
  'Empecemos con algunos datos para conocerte.',
  'Contame cómo entrenás actualmente.',
  'Quiero conocer tus objetivos y expectativas.',
  'Comprobá que toda la información sea correcta.',
]

// Ejercicios por disciplina
const power = [
  'squat',
  'bench',
  'deadlift',
] as const

const street = [
  'muscleUp',
  'pullup',
  'dip',
] as const

// Etiquetas de los campos
const labels = {
  name: 'Nombre y apellido',
  email: 'Correo electrónico',
  sport: '¿Qué disciplina practicás?',
  experience: '¿Hace cuánto entrenás?',
  days: '¿Cuántos días entrenás por semana?',
  squat: 'Sentadilla',
  bench: 'Press de banca',
  deadlift: 'Peso muerto',
  muscleUp: 'Muscle-up (lastre)',
  pullup: 'Dominadas (lastre)',
  dip: 'Fondos (lastre)',
  goal: '¿Qué querés lograr?',
  context: 'Contame un poco de vos (opcional)',
}

type Field = keyof typeof labels

export function CoachingForm() {
  // Estados
  const [step, setStep] = useState(0)
  const [summary, setSummary] = useState('')
  const [status, setStatus] = useState('')
  const [consent, setConsent] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  // Referencias
  const title = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const pending = useRef(false)

  const attempt = useRef({
    payload: '',
    id: '',
  })

  // React Hook Form + Yup
  const {
    register,
    control,
    trigger,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: yupResolver(coachingSchema),
    mode: 'onChange',
    shouldUnregister: false,
  })

  // Observar las respuestas
  const answers = useWatch({ control })

  const sport = answers.sport

  // Determinar ejercicios según disciplina
  const marks =
    sport === 'Ambas'
      ? [...power, ...street]
      : sport === 'Powerlifting'
        ? [...power]
        : sport === 'Streetlifting'
          ? [...street]
          : []

  // Campos correspondientes a cada paso
  const groups: Field[][] = [
    ['name', 'email', 'sport'],
    ['experience', 'days', ...marks],
    ['goal', 'context'],
  ]

  // Progreso del formulario
  const progress = ((step + 1) / stages.length) * 100

  // Detectar si existen respuestas sin enviar
  const hasDraft =
    !sent &&
    (enabled || !copied) &&
    Object.values(answers).some(
      (value) => Boolean(value?.trim()),
    )

  // Protección de navegación entre páginas
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasDraft &&
      currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    if (blocker.state !== 'blocked') return

    const confirmExit = window.confirm(
      'Todavía tenés una consulta sin enviar. Si salís, perderás tus respuestas. ¿Querés salir igualmente?',
    )

    if (confirmExit) {
      blocker.proceed()
    } else {
      blocker.reset()
    }
  }, [blocker])

  // Protección al cerrar o recargar la pestaña
  useEffect(() => {
    if (!hasDraft) return

    function handleBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault()
      event.returnValue = true
    }

    window.addEventListener(
      'beforeunload',
      handleBeforeUnload,
    )

    return () => {
      window.removeEventListener(
        'beforeunload',
        handleBeforeUnload,
      )
    }
  }, [hasDraft])

  // Navegación entre pasos
  function go(next: number) {
    setStep(next)
    setStatus('')
    setCopied(false)

    requestAnimationFrame(() => {
      title.current?.focus({
        preventScroll: true,
      })

      formRef.current?.scrollIntoView({
        block: 'start',
      })
    })
  }

  // Generar resumen
  function review(data: CoachingData) {
    const lines = groups.flatMap((group) =>
      group.flatMap((key) => {
        const value = data[key]

        if (!value) return []

        const isMark = marks.some(
          (mark) => mark === key,
        )

        const label =
          key === 'goal'
            ? 'Objetivo'
            : key === 'experience'
              ? 'Experiencia'
              : key === 'context'
                ? 'Sobre mí'
                : key === 'sport'
                  ? 'Disciplina'
                  : key === 'days'
                    ? 'Días de entrenamiento'
                    : labels[key]

        return [
          `${label}: ${value}${isMark ? ' kg' : ''}`,
        ]
      }),
    )

    setSummary(lines.join('\n'))
    setConsent(false)

    go(3)
  }

  // Copiar consulta
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary)

      setCopied(true)

      setStatus(
        'Consulta copiada correctamente. Todavía no se envió a Pablo.',
      )
    } catch {
      setStatus(
        'No pudimos copiar la consulta. Podés seleccionar el texto y copiarlo manualmente.',
      )
    }
  }

  // Enviar consulta al backend
  async function send(data: CoachingData) {
    if (
      !enabled ||
      !consent ||
      pending.current ||
      sent
    ) {
      return
    }

    pending.current = true
    setStatus('')

    try {
      const payload = JSON.stringify(data)

      if (attempt.current.payload !== payload) {
        attempt.current = {
          payload,
          id: crypto.randomUUID(),
        }
      }

      const response = await fetch('/api/coaching', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          data,
          id: attempt.current.id,
          consent,
        }),

        signal: AbortSignal.timeout(12000),
      })

      if (response.status === 429) {
        setStatus(
          'Demasiados intentos. Esperá un minuto antes de volver a enviar.',
        )

        return
      }

      if (response.status === 400) {
        setStatus(
          'Revisá tus respuestas antes de volver a enviar.',
        )

        return
      }

      if (response.status !== 202) {
        throw new Error('Error al enviar la consulta')
      }

      const result = await response.json()

      if (result.accepted !== true) {
        throw new Error('Envío no confirmado')
      }

      setSent(true)

      requestAnimationFrame(() => {
        title.current?.focus()
      })
    } catch {
      setStatus(
        'No pudimos confirmar el envío. Tus respuestas siguen guardadas en el formulario. Podés volver a intentarlo.',
      )
    } finally {
      pending.current = false
    }
  }

  // Renderizado de campos
  function field(key: Field) {
    const error = errors[key]?.message

    const attrs = {
      ...register(key),
      id: key,
      'aria-invalid': Boolean(error),
      'aria-describedby': error
        ? `${key}-error`
        : undefined,
    }

    const options =
      key === 'sport'
        ? sports
        : key === 'experience'
          ? levels
          : key === 'days'
            ? ['1', '2', '3', '4', '5', '6', '7']
            : null

    return (
      <div
        key={key}
        className="grid min-w-0 gap-2"
      >
        <label
          htmlFor={key}
          className="text-sm font-semibold text-foreground"
        >
          {labels[key]}
        </label>

        {/* Selects */}
        {options ? (
          <select
            {...attrs}
            className="w-full cursor-pointer rounded-md border border-border bg-background px-4 py-3.5 text-sm text-foreground transition-colors duration-300 outline-none hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/15 aria-invalid:border-error"
          >
            <option value="">
              Elegí una opción
            </option>

            {options.map((option) => (
              <option
                key={option}
                value={option}
              >
                {option}
              </option>
            ))}
          </select>
        ) : key === 'goal' || key === 'context' ? (

          /* Campos de texto largo */
          <textarea
            {...attrs}
            rows={5}
            maxLength={key === 'goal' ? 600 : 500}
            placeholder={
              key === 'goal'
                ? 'Quiero mejorar mis marcas, preparar mi primera competencia...'
                : 'De dónde sos, a qué te dedicás, cómo organizás tu semana y qué te motiva a entrenar...'
            }
            className="w-full resize-y rounded-md border border-border bg-background px-4 py-3.5 text-sm leading-relaxed text-foreground transition-colors duration-300 outline-none placeholder:text-zinc-600 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/15 aria-invalid:border-error"
          />

        ) : key === 'name' || key === 'email' ? (

          /* Datos personales */
          <input
            {...attrs}
            type={key === 'email' ? 'email' : 'text'}
            autoComplete={key}
            maxLength={key === 'name' ? 80 : 254}
            placeholder={
              key === 'name'
                ? 'Ej. Agustín Quinteros'
                : 'Ej. agustin@correo.com'
            }
            className="w-full rounded-md border border-border bg-background px-4 py-3.5 text-sm text-foreground transition-colors duration-300 outline-none placeholder:text-zinc-600 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/15 aria-invalid:border-error"
          />

        ) : (

          /* Marcas deportivas */
          <div className="relative">
            <input
              {...attrs}
              type="text"
              inputMode="decimal"
              placeholder="0"
              maxLength={6}
              className="w-full rounded-md border border-border bg-background py-3.5 pr-12 pl-4 text-sm text-foreground transition-colors duration-300 outline-none placeholder:text-zinc-600 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/15 aria-invalid:border-error"
            />

            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm font-medium text-muted">
              kg
            </span>
          </div>
        )}

        {/* Mensajes de validación */}
        {error && (
          <p
            id={`${key}-error`}
            role="alert"
            className="text-xs text-error"
          >
            {error}
          </p>
        )}
      </div>
    )
  }

  // Pantalla de envío exitoso
  if (sent) {
    return (
      <div className="form-step flex min-h-[420px] flex-col items-center justify-center rounded-xl border border-border bg-surface p-8 text-center">

        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2
            size={42}
            className="text-primary"
            aria-hidden="true"
          />
        </div>

        <h3
          ref={title}
          tabIndex={-1}
          className="font-display text-4xl uppercase"
        >
          Consulta <span className="text-primary">enviada</span>
        </h3>

        <p className="mt-5 max-w-sm leading-relaxed text-muted">
          ¡Gracias por contarme sobre vos! Voy a revisar tu
          solicitud y me voy a comunicar con vos a través del
          correo electrónico que me dejaste.
        </p>

        <a
          href="#inicio"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-primary-hover"
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
          />

          Volver al inicio
        </a>

      </div>
    )
  }

  return (
    <form
      ref={formRef}
      noValidate
      className="min-w-0 scroll-mt-6 rounded-xl border border-border bg-surface p-5 shadow-2xl sm:p-8 lg:p-10"
      onSubmit={async (event) => {
        event.preventDefault()

        if (step === 3) {
          await handleSubmit(send)(event)
          return
        }

        if (step === 2) {
          await handleSubmit(review, (issues) => {
            const first = groups.findIndex((group) =>
              group.some((key) => issues[key]),
            )

            if (first >= 0 && first !== step) {
              go(first)
            }
          })(event)

          return
        }

        const isValid = await trigger(groups[step], {
          shouldFocus: true,
        })

        if (isValid) {
          go(step + 1)
        }
      }}
    >
      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <p className="text-sm font-bold tracking-wide text-primary">
          Paso {step + 1} de {stages.length}
        </p>

        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2">
          <Clock3
            size={15}
            className="text-primary"
            aria-hidden="true"
          />

          <span className="text-xs font-medium text-muted">
            Te lleva unos 2 minutos
          </span>
        </div>

      </div>

      {/* Barra de progreso */}
      <div
        role="progressbar"
        aria-label="Progreso del formulario"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-border"
      >
        <div
          className="h-full rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-500 motion-safe:ease-out"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Título del paso */}
      <div className="mt-8 mb-7">

        <h3
          ref={title}
          tabIndex={-1}
          className="font-display text-3xl uppercase outline-none sm:text-4xl"
        >
          {stages[step]}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {descriptions[step]}
        </p>

      </div>

      {/* Contenido dinámico */}
      <div
        key={step}
        className="form-step grid gap-6"
      >
        {/* PASO 1 - Datos personales */}
        {step === 0 && (
          <>
            {field('name')}
            {field('email')}
            {field('sport')}
          </>
        )}

        {/* PASO 2 - Entrenamiento */}
        {step === 1 && (
          <>
            {field('experience')}

            {field('days')}

            {marks.length > 0 && (
              <fieldset className="min-w-0 border-t border-border pt-6">

                <legend className="sr-only">
                  Marcas deportivas
                </legend>

                <h4 className="font-semibold text-foreground">
                  Tus marcas actuales
                </h4>

                <p className="mt-2 mb-5 text-sm leading-relaxed text-muted">
                  Completá las marcas que conozcas. Si todavía
                  no las tenés, podés continuar sin completarlas.
                </p>

                <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                  {marks.map(field)}
                </div>

              </fieldset>
            )}
          </>
        )}

        {/* PASO 3 - Objetivos */}
        {step === 2 && (
          <>
            {field('goal')}

            {field('context')}

            <p className="text-xs leading-relaxed text-muted">
              Evitá incluir información médica o datos sensibles.
            </p>
          </>
        )}

        {/* PASO 4 - Resumen */}
        {step === 3 && (
          <div className="rounded-lg border border-border bg-background p-5">

            <p className="mb-4 text-sm font-bold text-primary">
              Resumen de tu solicitud
            </p>

            <p className="text-sm leading-7 wrap-anywhere whitespace-pre-wrap text-foreground">
              {summary}
            </p>

          </div>
        )}
      </div>

      {/* Consentimiento */}
      {step === 3 && enabled && (
        <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">

          <input
            type="checkbox"
            checked={consent}
            disabled={isSubmitting}
            onChange={(event) =>
              setConsent(event.target.checked)
            }
            className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary"
          />

          <span>
            Autorizo a Pablo Sommer a utilizar mis datos
            para responder esta consulta.{' '}

            <a
              href="/privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Ver política de privacidad
            </a>
          </span>

        </label>
      )}

      {/* Navegación */}
      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">

        {step > 0 && (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => go(step - 1)}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors duration-300 hover:text-white disabled:opacity-50"
          >
            <ArrowLeft
              size={18}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
            />

            Atrás
          </button>
        )}

        {step < 3 ? (
          <button
            key="next"
            type="submit"
            disabled={isSubmitting}
            className="group ml-auto inline-flex items-center justify-center gap-3 rounded-md bg-primary px-6 py-3.5 text-sm font-bold text-background transition-all duration-300 hover:bg-[#ff5963] hover:shadow-[0_0_25px_rgba(255,57,70,0.2)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {step === 2
              ? 'Revisar consulta'
              : 'Continuar'}

            <ArrowRight
              size={18}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            />
          </button>
        ) : (
          <button
            key="copy"
            type="button"
            disabled={isSubmitting}
            onClick={copy}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold transition-all duration-300 hover:border-primary hover:text-primary disabled:opacity-50"
          >
            {copied ? (
              <CheckCircle2
                size={17}
                aria-hidden="true"
              />
            ) : (
              <Copy
                size={17}
                aria-hidden="true"
              />
            )}

            {copied
              ? 'Consulta copiada'
              : 'Copiar consulta'}
          </button>
        )}

      </div>

      {/* Envío final */}
      {step === 3 && enabled && (
        <button
          type="submit"
          disabled={!consent || isSubmitting}
          className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-md bg-primary px-6 py-4 font-bold text-background transition-all duration-300 hover:bg-[#ff5963] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                size={20}
                className="animate-spin"
                aria-hidden="true"
              />

              Enviando consulta...
            </>
          ) : (
            <>
              <Send
                size={19}
                aria-hidden="true"
              />

              Enviar consulta
            </>
          )}
        </button>
      )}

      {/* Información de modo desarrollo */}
      {step === 3 && !enabled && (
        <p className="mt-5 text-sm leading-relaxed text-muted">
          El envío todavía no está habilitado.
          Podés copiar tu consulta.
        </p>
      )}

      {/* Mensajes de estado */}
      {status && (
        <p
          role="status"
          className="mt-5 text-sm leading-relaxed text-muted"
        >
          {status}
        </p>
      )}

    </form>
  )
}