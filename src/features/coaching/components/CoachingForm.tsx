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

// Configuración de Formspree
const formId =
  import.meta.env.VITE_FORMSPREE_ID?.trim()

const enabled =
  !!formId && /^[a-z0-9]+$/i.test(formId)

// Pasos del formulario
const stages = [
  'Tus datos',
  'Entrenamiento',
  'Objetivos y contacto',
  'Revisá tu consulta',
]

const descriptions = [
  'Empecemos con algunos datos para conocerte.',
  'Contame cómo entrenás actualmente.',
  'Quiero conocer tus objetivos y expectativas.',
  'Comprobá que toda la información sea correcta.',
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
  const [summary, setSummary] = useState('')
  const [status, setStatus] = useState('')
  const [consent, setConsent] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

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

  // Campos por paso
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

  // Calcular progreso
  const progress =
    ((step + 1) / stages.length) * 100

  // Detectar formulario pendiente
  const hasDraft =
    !sent &&
    (enabled || !copied) &&
    Object.values(answers).some(
      (value) => Boolean(value?.trim()),
    )

  // Protección al abandonar la landing
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      hasDraft &&
      currentLocation.pathname !==
        nextLocation.pathname,
  )

  useEffect(() => {
    if (blocker.state !== 'blocked') return

    const confirmExit = window.confirm(
      'Todavía tenés una consulta pendiente. Si salís, perderás tus respuestas. ¿Querés salir igualmente?',
    )

    if (confirmExit) {
      blocker.proceed()
    } else {
      blocker.reset()
    }
  }, [blocker])

  // Protección al cerrar o recargar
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

  // Normalizar Instagram
  function formatInstagram(value: string) {
    return `@${value.replace(/^@/, '')}`
  }

  // Generar resumen de la consulta
  function review(data: CoachingData) {
    const lines = groups
      .flat()
      .filter((key) => data[key])
      .map((key) => {
        const value = data[key]

        if (key === 'instagram' && value) {
          return `Instagram: ${formatInstagram(value)}`
        }

        if (key === 'whatsapp') {
          return `WhatsApp: ${value}`
        }

        const unit = marks.includes(key)
          ? ' kg'
          : ''

        return `${labels[key]}: ${value}${unit}`
      })

    setSummary(lines.join('\n\n'))

    go(3)
  }

  // Copiar consulta
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        summary,
      )

      setCopied(true)

      setStatus(
        'Consulta copiada correctamente. Todavía no se envió a Pablo.',
      )
    } catch {
      setStatus(
        'Seleccioná el resumen y copialo manualmente.',
      )
    }
  }

  // Enviar mediante Formspree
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
      const body = new FormData()

      body.set('name', data.name)
      body.set('email', data.email)
      body.set('disciplina', data.sport)
      body.set('message', summary)
      body.set('consentimiento', 'Sí')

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
          formatInstagram(data.instagram),
        )
      }

      const response = await fetch(
        `https://formspree.io/f/${formId}`,
        {
          method: 'POST',

          headers: {
            Accept: 'application/json',
          },

          body,

          signal: AbortSignal.timeout(15000),
        },
      )

      if (response.status === 429) {
        setStatus(
          'Demasiados intentos. Esperá un momento antes de volver a enviar.',
        )

        return
      }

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

      setSent(true)

      requestAnimationFrame(() => {
        title.current?.focus()
      })
    } catch {
      setStatus(
        'No pudimos confirmar el envío. Tus respuestas siguen acá. Podés volver a intentarlo.',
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

          {/* Icono WhatsApp */}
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

          {/* Icono Instagram */}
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

        {/* Selects */}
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

          // Objetivos y presentación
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

          // Datos personales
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

          // WhatsApp
          <input
            {...attrs}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={32}
            placeholder="Código de área y número"
          />

        ) : key === 'instagram' ? (

          // Instagram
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

          // Marcas deportivas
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

        {/* Error de validación */}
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
          Consulta{' '}
          <span className="text-primary">
            enviada
          </span>
        </h3>

        <p className="mt-5 max-w-sm leading-relaxed text-muted">
          ¡Gracias por contarme sobre vos!
          Voy a revisar tu solicitud y comunicarme
          con vos por alguno de los medios de
          contacto que me dejaste.
        </p>

        <a
          href="#inicio"
          className="mt-8 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-primary-hover"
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

        if (step === 3) {
          return handleSubmit(send)(event)
        }

        if (step === 2) {
          return handleSubmit(
            review,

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

        {/* PASO 4 - Resumen */}
        {step === 3 && (
          <div className="rounded-lg border border-border bg-background p-5">

            <p className="mb-5 text-sm font-bold text-primary">
              Resumen de tu solicitud
            </p>

            <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap text-foreground">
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
            Autorizo a Pablo Sommer a utilizar mis
            datos para responder mi consulta a través
            de los medios de contacto que indiqué.
            La solicitud se procesa mediante
            Formspree.{' '}

            <a
              href="/privacidad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2"
            >
              Política de privacidad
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

        {step < 3 ? (
          <button
            key="next"
            type="submit"
            disabled={
              isSubmitting ||
              isValidating
            }
            className="group ml-auto inline-flex items-center justify-center gap-3 rounded-md bg-primary px-6 py-3.5 text-sm font-bold text-background transition-all duration-300 hover:bg-[#ff5963] disabled:cursor-not-allowed disabled:opacity-50"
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
              <CheckCircle2 size={17} />
            ) : (
              <Copy size={17} />
            )}

            {copied
              ? 'Consulta copiada'
              : 'Copiar consulta'}

          </button>
        )}

      </div>

      {/* Envío mediante Formspree */}
      {step === 3 && enabled && (
        <button
          type="submit"
          disabled={
            !consent ||
            isSubmitting
          }
          className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-md bg-primary px-6 py-4 font-bold text-background transition-all duration-300 hover:bg-[#ff5963] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                size={20}
                className="animate-spin"
              />

              Enviando consulta...
            </>
          ) : (
            <>
              <Send size={19} />

              Enviar consulta
            </>
          )}
        </button>
      )}

      {/* Modo desarrollo */}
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