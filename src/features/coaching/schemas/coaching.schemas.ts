import * as yup from 'yup'

// Disciplinas disponibles
export const sports = [
  'Powerlifting',
  'Streetlifting',
  'Ambas',
] as const

// Experiencia
export const levels = [
  'Estoy empezando',
  'Menos de un año',
  'De 1 a 3 años',
  'Más de 3 años',
] as const

const required = 'Completá este campo.'

// Validación de marcas deportivas
const mark = (excluded: string) =>
  yup
    .string()
    .trim()
    .when('sport', {
      is: excluded,

      then: (field) => field.strip(),

      otherwise: (field) =>
        field.test(
          'kg',
          'Ingresá un peso entre 0 y 999 kg, con hasta dos decimales.',
          (value) => {
            if (!value) return true

            const validFormat =
              /^\d{1,3}([.,]\d{1,2})?$/.test(value)

            const weight = Number(
              value.replace(',', '.'),
            )

            return (
              validFormat &&
              weight >= 0 &&
              weight <= 999
            )
          },
        ),
    })

// Esquema principal
export const coachingSchema = yup.object({

  name: yup
    .string()
    .trim()
    .required('Ingresá tu nombre y apellido.')
    .min(3, 'Ingresá al menos 3 caracteres.')
    .max(80, 'Máximo 80 caracteres.'),

  email: yup
    .string()
    .trim()
    .required('Ingresá tu correo electrónico.')
    .email('Ingresá un correo electrónico válido.')
    .max(254, 'Máximo 254 caracteres.'),

  sport: yup
    .string()
    .oneOf(
      sports,
      'Seleccioná una disciplina válida.',
    )
    .required('Seleccioná una disciplina.'),

  experience: yup
    .string()
    .oneOf(
      levels,
      'Seleccioná tu experiencia.',
    )
    .required(required),

  days: yup
    .string()
    .required(required)
    .matches(
      /^[1-7]$/,
      'Seleccioná entre 1 y 7 días.',
    ),

  // Powerlifting
  squat: mark('Streetlifting'),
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
    .min(5, 'Contame un poco más sobre tu objetivo.')
    .max(600, 'Máximo 600 caracteres.'),

  // Presentación personal
  context: yup
    .string()
    .trim()
    .max(500, 'Máximo 500 caracteres.'),
})

export type CoachingData = yup.InferType<
  typeof coachingSchema
>