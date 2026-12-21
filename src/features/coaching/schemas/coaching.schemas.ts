import * as yup from 'yup'

export const sports = [
  'Powerlifting',
  'Streetlifting',
  'Ambas',
] as const

export const levels = [
  'Estoy empezando',
  'Menos de un año',
  'De 1 a 3 años',
  'Más de 3 años',
] as const

const domains = new Set([
  'gmail.com',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'yahoo.com',
  'yahoo.com.ar',
  'icloud.com',
  'proton.me',
  'protonmail.com',
])

const required = 'Completá este campo.'

// Validación de marcas deportivas
const weight = yup
  .string()
  .trim()
  .test(
    'kg',
    'Ingresá entre 0 y 999 kg, con hasta dos decimales.',
    (value) => {
      if (!value) return true

      const validFormat =
        /^\d{1,3}([.,]\d{1,2})?$/.test(value)

      const number = Number(
        value.replace(',', '.'),
      )

      return (
        validFormat &&
        Number.isFinite(number) &&
        number >= 0 &&
        number <= 999
      )
    },
  )

// Excluir ejercicios según disciplina
const mark = (excluded: string) =>
  weight.when('sport', {
    is: excluded,
    then: (field) => field.strip(),
  })

// Esquema principal
export const coachingSchema = yup.object({

  // Datos personales
  name: yup
    .string()
    .trim()
    .required('Ingresá tu nombre y apellido.')
    .min(3, 'Ingresá al menos 3 caracteres.')
    .max(80, 'Máximo 80 caracteres.')
    .matches(
      /^[\p{L}\p{M}]+(?:[ ’'-][\p{L}\p{M}]+)*$/u,
      'Ingresá un nombre válido.',
    ),

  email: yup
    .string()
    .trim()
    .required('Ingresá tu correo electrónico.')
    .max(254, 'El correo es demasiado largo.')
    .email('Ingresá un correo electrónico válido.')
    .test(
      'domain',
      'Utilizá Gmail, Outlook, Hotmail, Live, Yahoo, iCloud o Proton.',
      (value) => {
        if (!value) return true

        const [user, host] = value.split('@')

        if (!user || !host) return false

        return (
          user.length <= 64 &&
          !user.startsWith('.') &&
          !user.endsWith('.') &&
          !user.includes('..') &&
          domains.has(host.toLowerCase())
        )
      },
    ),

  // Disciplina
  sport: yup
    .string()
    .oneOf(
      sports,
      'Seleccioná una disciplina.',
    )
    .required(required),

  // Experiencia
  experience: yup
    .string()
    .oneOf(
      levels,
      'Seleccioná tu experiencia.',
    )
    .required(required),

  // Disponibilidad
  days: yup
    .string()
    .required(required)
    .matches(
      /^[1-7]$/,
      'Seleccioná entre 1 y 7 días.',
    ),

  // Ejercicio compartido
  squat: weight,

  // Powerlifting
  bench: mark('Streetlifting'),
  deadlift: mark('Streetlifting'),

  // Streetlifting
  muscleUp: mark('Powerlifting'),
  pullup: mark('Powerlifting'),
  dip: mark('Powerlifting'),

  // Objetivos
  goal: yup
    .string()
    .trim()
    .required('Contame qué querés lograr.')
    .min(5, 'Contame un poco más.')
    .max(600, 'Máximo 600 caracteres.'),

  // Presentación personal
  context: yup
    .string()
    .trim()
    .max(500, 'Máximo 500 caracteres.'),

  // WhatsApp opcional
  whatsapp: yup
    .string()
    .trim()
    .optional()
    .max(32, 'El número es demasiado largo.')
    .test(
      'whatsapp',
      'Ingresá un número válido de entre 8 y 15 dígitos.',
      (value) => {
        if (!value) return true

        const validFormat =
          /^\+?\d+(?:[ -]+\d+)*$/.test(value)

        const digits = value.replace(/\D/g, '')

        return (
          validFormat &&
          digits.length >= 8 &&
          digits.length <= 15
        )
      },
    ),

  // Instagram opcional
  instagram: yup
    .string()
    .trim()
    .optional()
    .test(
      'instagram',
      'Ingresá un usuario válido, con o sin @.',
      (value) => {
        if (!value) return true

        return /^@?(?!\.)(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9._]{1,30}$/.test(
          value,
        )
      },
    ),
})

export type CoachingData = yup.InferType<
  typeof coachingSchema
>