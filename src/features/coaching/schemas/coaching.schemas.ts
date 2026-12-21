import * as yup from 'yup'

export const sports = ['Powerlifting', 'Streetlifting', 'Ambas'] as const
export const levels = [
  'Estoy empezando',
  'Menos de un año',
  'De 1 a 3 años',
  'Más de 3 años',
] as const

const required = 'Completá este campo.'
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
          'Ingresá de 0 a 999 kg, con hasta dos decimales.',
          (value) =>
            !value ||
            (/^\d{1,3}([.,]\d{1,2})?$/.test(value) &&
              Number(value.replace(',', '.')) <= 999),
        ),
    })

export const coachingSchema = yup.object({
  name: yup.string().trim().required(required).max(80, 'Máximo 80 caracteres.'),
  email: yup
    .string()
    .trim()
    .required(required)
    .email('Revisá tu correo.')
    .max(254, 'Máximo 254 caracteres.'),
  sport: yup.string().oneOf(sports, 'Elegí una disciplina.').required(required),
  experience: yup
    .string()
    .oneOf(levels, 'Elegí tu experiencia.')
    .required(required),
  days: yup
    .string()
    .required(required)
    .matches(/^[1-7]$/, 'Elegí de 1 a 7 días.'),
  squat: mark('Streetlifting'),
  bench: mark('Streetlifting'),
  deadlift: mark('Streetlifting'),
  pullup: mark('Powerlifting'),
  dip: mark('Powerlifting'),
  goal: yup
    .string()
    .trim()
    .required('Contame qué querés lograr.')
    .max(600, 'Máximo 600 caracteres.'),
  context: yup.string().trim().max(500, 'Máximo 500 caracteres.'),
})

export type CoachingData = yup.InferType<typeof coachingSchema>