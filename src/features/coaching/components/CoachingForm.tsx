import { useEffect, useRef, useState } from 'react'
import { useBlocker } from 'react-router'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  Send,
} from 'lucide-react'

import {
  coachingSchema,
  levels,
  sports,
  type CoachingData,
} from '../schemas/coaching.schemas'

// Endpoint de Formspree
const endpoint = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`

// Pasos del formulario
const stages = [
  'Tus datos',
  'Entrenamiento',
  'Objetivos y contacto',
]

const descriptions = [
  'Empecemos con algunos datos para conocerte.',
  'Contame cómo entrenás actualmente.',
  'Quiero conocer tus objetivos y expectativas.',
]

// Etiquetas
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
  whatsapp: 'WhatsApp',
  instagram: 'Instagram',
}

type Field = keyof typeof labels

// Ejercicios
const power: Field[] = [
  'squat',
  'bench',
  'deadlift',
]

const street: Field[] = [
  'muscleUp',
  'pullup',
  'dip',
]

// Opciones de los select
const options: Partial<
  Record<Field, readonly string[]>
> = {
  sport: sports,
  experience: levels,
  days: ['1', '2', '3', '4', '5', '6', '7'],
}

export function CoachingForm() {
  // Estados
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState('')
  const [consent, setConsent] = useState(false)
  const [sent, setSent] = useState(false)

  // Referencias
  const title = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const pending = useRef(false)

  // React Hook Form
  const {
    register,
    control,
    trigger,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
      isValidating,
    },
  } = useForm({
    resolver: yupResolver(coachingSchema),
    mode: 'onChange',
    shouldUnregister: false,
  })

  const answers = useWatch({ control })

  const sport = answers.sport

  // Ejercicios según disciplina
  const marks: Field[] =
    sport === 'Ambas'
      ? [...power, ...street]
      : sport === 'Streetlifting'
        ? [...street, 'squat']
        : sport === 'Powerlifting'
          ? [...power]
          : []

  // Campos correspondientes a cada paso
  const groups: Field[][] = [
    ['name', 'email', 'sport'],

    ['experience', 'days', ...marks],

    [
      'goal',
      'context',
      'whatsapp',
      'instagram',
    ],
  ]

  // Progreso del formulario
  const progress = Math.round(
    ((step + 1) / stages.length) * 100,
  )

  // Detectar respuestas pendientes
  const hasDraft =
    !sent &&
    Object.values(answers).some(
      (value) => Boolean(value?.trim()),
    )

  // Confirmación al abandonar la landing
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasDraft &&
      currentLocation.pathname !==
      nextLocation.pathname,
  )

  useEffect(() => {
    if (blocker.state !== 'blocked') return

    const confirmExit = window.confirm(
      'Todavía no terminaste tu solicitud. Si salís, perderás tus respuestas. ¿Querés salir igualmente?',
    )

    if (confirmExit) {
      blocker.proceed()
    } else {
      blocker.reset()
    }
  }, [blocker])

  // Confirmación al cerrar o recargar
  useEffect(() => {
    if (!hasDraft) return

    function handleBeforeUnload(
      event: BeforeUnloadEvent,
    ) {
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
    setConsent(false)
    setStatus('')

    requestAnimationFrame(() => {
      title.current?.focus({
        preventScroll: true,
      })

      formRef.current?.scrollIntoView({
        block: 'start',
      })
    })
  }

  // Enviar consulta mediante Formspree
  async function send(data: CoachingData) {
    if (
      !consent ||
      pending.current ||
      sent
    ) {
      return
    }

    pending.current = true
    setStatus('')

    try {
      const body = new FormData()

      // Datos personales
      body.set('name', data.name)
      body.set('email', data.email)

      // Información deportiva
      body.set('Disciplina', data.sport)
      body.set('Experiencia', data.experience)
      body.set('Días de entrenamiento', data.days)

      // Marcas deportivas
      for (const key of marks) {
        const value = data[key]

        if (value) {
          body.set(
            labels[key],
            `${value} kg`,
          )
        }
      }

      // Objetivos
      body.set('message', data.goal)

      // Presentación opcional
      if (data.context) {
        body.set(
          'Presentación personal',
          data.context,
        )
      }

      // WhatsApp opcional
      if (data.whatsapp) {
        body.set(
          'whatsapp',
          data.whatsapp.replace(/[ -]/g, ''),
        )
      }

      // Instagram opcional
      if (data.instagram) {
        body.set(
          'instagram',
          `@${data.instagram.replace(/^@/, '')}`,
        )
      }

      body.set('Consentimiento', 'Sí')

      // Petición HTTP
      const response = await fetch(endpoint, {
        method: 'POST',

        headers: {
          Accept: 'application/json',
        },

        body,

        signal: AbortSignal.timeout(15000),
      })

      // Demasiadas solicitudes
      if (response.status === 429) {
        setStatus(
          'Demasiados intentos. Esperá un momento antes de volver a enviar.',
        )

        return
      }

      // Validar respuesta
      if (
        !response.ok ||
        !response.headers
          .get('content-type')
          ?.includes('application/json')
      ) {
        throw new Error('Error al enviar')
      }

      const result = await response.json()

      if (
        result.ok === false ||
        result.errors?.length
      ) {
        throw new Error('Envío rechazado')
      }

      // Envío exitoso
      setSent(true)

      requestAnimationFrame(() => {
        title.current?.focus({
          preventScroll: true,
        })

        title.current?.scrollIntoView({
          block: 'center',
        })
      })
    } catch {
      setStatus(
        'No pudimos confirmar el envío de tu consulta. Tus respuestas siguen acá. Podés volver a intentarlo.',
      )
    } finally {
      pending.current = false
    }
  }

  // Renderizar campos
  function field(key: Field) {
    const error = errors[key]?.message

    const attrs = {
      ...register(key),

      id: key,

      'aria-invalid': Boolean(error),

      'aria-describedby': error
        ? `${key}-error`
        : undefined,

      className:
        'w-full rounded-md border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-zinc-600 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/15 aria-invalid:border-error',
    }

    const list = options[key]

    return (
      <div
        key={key}
        className="grid min-w-0 gap-2"
      >

        <label
          htmlFor={key}
          className="flex flex-wrap items-center gap-2 text-sm font-semibold text-foreground"
        >

          {/* WhatsApp */}
          {key === 'whatsapp' && (
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="shrink-0 text-primary"
              aria-hidden="true"
            >
              <path d="M3 21l1.4-5A9.5 9.5 0 1 1 8 19.9Z" />

              <path
                fill="currentColor"
                stroke="none"
                d="M8 6.8c-3 2.5 4 11.8 8.3 9.8l1-1.9-3.4-1.7-1.1 1.2a9 9 0 0 1-3-3.4l1.1-1L9.5 6.7Z"
              />
            </svg>
          )}

          {/* Instagram */}
          {key === 'instagram' && (
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="shrink-0 text-primary"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
              />

              <circle
                cx="12"
                cy="12"
                r="4"
              />

              <circle
                cx="17.5"
                cy="6.5"
                r="0.5"
              />
            </svg>
          )}

          {labels[key]}

          {(key === 'whatsapp' ||
            key === 'instagram') && (
              <span className="text-xs font-normal text-muted">
                (opcional)
              </span>
            )}

        </label>

        {list ? (
          <select {...attrs}>
            <option value="">
              Elegí una opción
            </option>

            {list.map((option) => (
              <option
                key={option}
                value={option}
              >
                {option}
              </option>
            ))}
          </select>

        ) : key === 'goal' ||
          key === 'context' ? (

          <textarea
            {...attrs}
            rows={4}
            maxLength={
              key === 'goal' ? 600 : 500
            }
            placeholder={
              key === 'goal'
                ? 'Contame qué te gustaría conseguir con el entrenamiento...'
                : 'De dónde sos, a qué te dedicás y cómo organizás tu semana...'
            }
          />

        ) : key === 'name' ||
          key === 'email' ? (

          <input
            {...attrs}
            type={
              key === 'email'
                ? 'email'
                : 'text'
            }
            autoComplete={key}
            maxLength={
              key === 'name' ? 80 : 254
            }
            placeholder={
              key === 'name'
                ? 'Tu nombre y apellido'
                : 'Tu correo electrónico'
            }
          />

        ) : key === 'whatsapp' ? (

          <input
            {...attrs}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={32}
            placeholder="Código de área y número"
          />

        ) : key === 'instagram' ? (

          <input
            {...attrs}
            type="text"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            maxLength={31}
            placeholder="@usuario"
          />

        ) : (

          <div className="relative">

            <input
              {...attrs}
              type="text"
              inputMode="decimal"
              placeholder="0"
              maxLength={6}
              className={`${attrs.className} pr-12`}
            />

            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-muted">
              kg
            </span>

          </div>
        )}

        {/* Mensaje de error */}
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
      <div className="form-step flex min-h-[450px] flex-col items-center justify-center rounded-xl border border-border bg-surface p-8 text-center">

        <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">

          <CheckCircle2
            size={44}
            className="text-primary"
            aria-hidden="true"
          />

        </div>

        <h3
          ref={title}
          tabIndex={-1}
          className="font-display text-4xl uppercase outline-none sm:text-5xl"
        >
          Consulta{' '}
          <span className="text-primary">
            enviada
          </span>
        </h3>

        <p className="mt-6 max-w-sm text-lg font-semibold">
          ¡Gracias por querer entrenar conmigo!
        </p>

        <p className="mt-4 max-w-sm leading-relaxed text-muted">
          Voy a revisar tu solicitud y comunicarme
          con vos por alguno de los medios de
          contacto que me dejaste.
        </p>

        <a
          href="#inicio"
          className="mt-9 inline-flex items-center gap-3 rounded-md bg-primary px-6 py-3.5 font-bold text-background transition-all duration-300 hover:bg-[#ff5963]"
        >
          <ArrowLeft size={18} />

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

        if (
          pending.current ||
          isSubmitting
        ) {
          return
        }

        // Enviar directamente desde el paso 3
        if (step === 2) {
          return handleSubmit(
            send,

            (issues) => {
              const first = groups.findIndex(
                (group) =>
                  group.some(
                    (key) => issues[key],
                  ),
              )

              if (
                first >= 0 &&
                first !== step
              ) {
                go(first)
              }
            },
          )(event)
        }

        // Validar paso actual
        const isValid = await trigger(
          groups[step],
          {
            shouldFocus: true,
          },
        )

        if (isValid) {
          go(step + 1)
        }
      }}
    >

      {/* Encabezado */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <p className="text-sm font-bold text-primary">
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
          className="h-full rounded-full bg-primary motion-safe:transition-[width] motion-safe:duration-500"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Título */}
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

        {/* PASO 1 - Datos */}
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

            <fieldset className="min-w-0 border-t border-border pt-6">

              <legend className="sr-only">
                Marcas deportivas
              </legend>

              <h4 className="font-semibold">
                Tus marcas actuales
              </h4>

              <p className="mt-2 mb-5 text-sm leading-relaxed text-muted">
                Completá las marcas que conozcas.
                Si todavía no las tenés, podés
                continuar sin completarlas.
              </p>

              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                {marks.map(field)}
              </div>

            </fieldset>
          </>
        )}

        {/* PASO 3 - Objetivos y contacto */}
        {step === 2 && (
          <>
            {field('goal')}

            {field('context')}

            <fieldset className="min-w-0 border-t border-border pt-6">

              <legend className="sr-only">
                Medios de contacto opcionales
              </legend>

              <h4 className="text-base font-semibold text-foreground">
                Otros medios de contacto
              </h4>

              <p className="mt-2 mb-5 text-sm leading-relaxed text-muted">
                Si preferís que te contacte por otro
                medio, podés dejarme tu WhatsApp
                o Instagram.
              </p>

              <div className="grid min-w-0 gap-5 sm:grid-cols-2">

                {field('whatsapp')}

                {field('instagram')}

              </div>

            </fieldset>

            <p className="text-xs leading-relaxed text-muted">
              Evitá incluir información médica
              o datos sensibles.
            </p>

          </>
        )}

      </div>

      {/* Consentimiento */}
      {step === 2 && (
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
            Leí la{' '}

            <a
              href="/privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-primary-hover"
            >
              Política de privacidad
            </a>

            {' '}y autorizo a Pablo Sommer a utilizar mis
            datos para responder mi consulta. Acepto
            expresamente que la información sea procesada
            y almacenada por el proovedor Formspree 
          </span>

        </label>
      )}

      {/* Botones de navegación */}
      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">

        {step > 0 && (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => go(step - 1)}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-white disabled:opacity-50"
          >
            <ArrowLeft
              size={18}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
            />

            Atrás
          </button>
        )}

        {/* Continuar */}
        {step < 2 && (
          <button
            key="next"
            type="submit"
            disabled={
              isSubmitting ||
              isValidating
            }
            className="group ml-auto inline-flex items-center justify-center gap-3 rounded-md bg-primary px-6 py-3.5 text-sm font-bold text-background transition-all duration-300 hover:bg-[#ff5963] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continuar

            <ArrowRight
              size={18}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            />

          </button>
        )}

        {/* Enviar consulta */}
        {step === 2 && (
          <button
            key="send"
            type="submit"
            disabled={
              !consent ||
              isSubmitting ||
              isValidating
            }
            className="group ml-auto inline-flex items-center justify-center gap-3 rounded-md bg-primary px-6 py-3.5 text-sm font-bold text-background transition-all duration-300 hover:bg-[#ff5963] hover:shadow-[0_0_25px_rgba(255,57,70,0.25)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  size={19}
                  className="animate-spin"
                />

                Enviando...
              </>
            ) : (
              <>
                Enviar consulta

                <Send
                  size={18}
                  className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        )}

      </div>

      {/* Mensajes de error */}
      {status && (
        <p
          role="alert"
          className="mt-5 rounded-md border border-primary/30 bg-primary/5 p-4 text-sm leading-relaxed text-primary"
        >
          {status}
        </p>
      )}

    </form>
  )
}