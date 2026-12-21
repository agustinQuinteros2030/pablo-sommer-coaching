import { useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { coachingSchema, levels, sports, type CoachingData } from '../schemas/coaching.schemas'

const stages = ['Tus datos', 'Entrenamiento', 'Objetivos', 'Revisá tu consulta']
const power = ['squat', 'bench', 'deadlift'] as const
const street = ['pullup', 'dip'] as const
const labels = {
  name: 'Nombre y apellido',
  email: 'Correo electrónico',
  sport: 'Disciplina',
  experience: '¿Hace cuánto entrenás?',
  days: 'Días por semana',
  squat: 'Sentadilla',
  bench: 'Press de banca',
  deadlift: 'Peso muerto',
  pullup: 'Dominadas (lastre)',
  dip: 'Fondos (lastre)',
  goal: '¿Qué querés lograr?',
  context: 'Contame un poco de vos (opcional)',
}
type Field = keyof typeof labels

export function CoachingForm() {
  const [step, setStep] = useState(0)
  const [summary, setSummary] = useState('')
  const [status, setStatus] = useState('')
  const title = useRef<HTMLHeadingElement>(null)
  const {
    register,
    control,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(coachingSchema),
    mode: 'onChange',
  })
  const sport = useWatch({ control, name: 'sport' })
  const marks =
    sport === 'Ambas'
      ? [...power, ...street]
      : sport === 'Powerlifting'
        ? [...power]
        : sport === 'Streetlifting'
          ? [...street]
          : []
  const groups: Field[][] = [
    ['name', 'email'],
    ['sport', 'experience', 'days', ...marks],
    ['goal', 'context'],
  ]

  function go(next: number) {
    setStep(next)
    setStatus('')
    requestAnimationFrame(() => title.current?.focus())
  }

  function review(data: CoachingData) {
    const lines = groups.flatMap((group) =>
      group.flatMap((key) => {
        const value = data[key]
        return value
          ? [
              (key === 'goal'
                ? 'Objetivo'
                : key === 'experience'
                  ? 'Experiencia'
                  : key === 'context'
                    ? 'Sobre mí'
                    : labels[key]) +
                ': ' +
                value +
                (marks.some((k) => k === key) ? ' kg' : ''),
            ]
          : []
      }),
    )
    setSummary(lines.join('\n'))
    go(3)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary)
      setStatus('Consulta copiada. Todavía no se envió a Pablo.')
    } catch {
      setStatus('Seleccioná el texto de arriba y copialo manualmente.')
    }
  }

  function field(key: Field) {
    const error = errors[key]?.message
    const attrs = {
      ...register(key),
      id: key,
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? key + '-error' : undefined,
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
      <div key={key} className="grid min-w-0 gap-2">
        <label htmlFor={key} className="text-sm font-semibold">
          {labels[key]}
        </label>
        {options ? (
          <select {...attrs}>
            <option value="">Elegí una opción</option>
            {options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        ) : key === 'goal' || key === 'context' ? (
          <textarea
            {...attrs}
            rows={4}
            maxLength={key === 'goal' ? 600 : 500}
            placeholder={
              key === 'goal'
                ? 'Quiero preparar mi primera competencia…'
                : 'De dónde sos, a qué te dedicás y cómo organizás tu semana…'
            }
          />
        ) : key === 'name' || key === 'email' ? (
          <input
            {...attrs}
            type={key === 'email' ? 'email' : 'text'}
            autoComplete={key}
            maxLength={key === 'name' ? 80 : 254}
          />
        ) : (
          <input {...attrs} inputMode="decimal" placeholder="kg" />
        )}
        {error && (
          <p id={key + '-error'} role="alert" className="text-sm text-error">
            {error}
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      noValidate
      className="min-w-0 border border-border bg-surface p-5 sm:p-8"
      onSubmit={async (event) => {
        event.preventDefault()
        if (step === 2) {
          await handleSubmit(review, (issues) => {
            const first = groups.findIndex((group) =>
              group.some((key) => issues[key]),
            )
            if (first >= 0 && first !== step) go(first)
          })(event)
        } else if (
          step < 2 &&
          (await trigger(groups[step], { shouldFocus: true }))
        ) {
          go(step + 1)
        }
      }}
    >
      <p className="text-sm font-semibold text-primary">Paso {step + 1} de 4</p>
      <progress
        aria-label="Progreso de la consulta"
        value={step + 1}
        max={4}
        className="mt-3 block h-1 w-full accent-primary"
      />
      <h2 ref={title} tabIndex={-1} className="my-6 text-3xl uppercase">
        {stages[step]}
      </h2>

      <div className="grid gap-5 [&_input]:min-w-0 [&_input]:bg-background [&_input]:p-3 [&_select]:min-w-0 [&_select]:bg-background [&_select]:p-3 [&_textarea]:min-w-0 [&_textarea]:bg-background [&_textarea]:p-3">
        {step === 0 && groups[0].map(field)}
        {step === 1 && (
          <>
            {field('sport')}
            {field('experience')}
            {field('days')}
            {marks.length > 0 && (
              <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2">
                <legend className="mb-3 text-sm text-muted">
                  Marcas actuales en kg (opcionales)
                </legend>
                {marks.map(field)}
              </fieldset>
            )}
          </>
        )}
        {step === 2 && groups[2].map(field)}
        {step === 3 && (
          <p className="leading-relaxed wrap-anywhere whitespace-pre-wrap">
            {summary}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        {step > 0 && (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => go(step - 1)}
          >
            Atrás
          </button>
        )}
        {step < 3 ? (
          <button
            key="next"
            type="submit"
            disabled={isSubmitting}
            className="ml-auto bg-primary px-5 py-3 font-bold text-background"
          >
            {step === 2 ? 'Revisar consulta' : 'Continuar'}
          </button>
        ) : (
          <button
            key="copy"
            type="button"
            onClick={copy}
            className="bg-primary px-5 py-3 font-bold text-background"
          >
            Copiar consulta
          </button>
        )}
      </div>
      <p role="status" className="mt-3 text-sm text-muted">
        {status}
      </p>
    </form>
  )
}