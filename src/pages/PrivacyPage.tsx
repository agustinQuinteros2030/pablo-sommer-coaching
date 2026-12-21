import { Link } from 'react-router'

import {
  ArrowLeft,
  ArrowUpRight,
  Mail,
  ShieldCheck,
} from 'lucide-react'

const email = 'sommerpablo67@gmail.com'

const address =
  import.meta.env.VITE_COACHING_ADDRESS?.trim()

const sections = [
  {
    number: '01',
    title: 'Información que recopilamos',
    paragraphs: [
      'Al completar el formulario de asesoramiento online, se solicitan determinados datos personales y deportivos necesarios para conocer tu situación actual y responder tu consulta.',
      'Los datos obligatorios incluyen nombre y apellido, correo electrónico, disciplina deportiva, experiencia de entrenamiento, disponibilidad semanal y objetivos personales.',
      'También podés proporcionar voluntariamente tus marcas deportivas, una presentación personal, tu número de WhatsApp y tu usuario de Instagram.',
      'Si no completás los campos obligatorios, el formulario no podrá enviarse. Proporcionar información incorrecta puede impedir que recibas una respuesta.',
    ],
  },

  {
    number: '02',
    title: 'Finalidad de los datos',
    paragraphs: [
      'La información proporcionada se utiliza para conocer tus objetivos deportivos, evaluar tus necesidades de entrenamiento y responder tu solicitud de asesoramiento.',
      'Los datos de contacto permiten establecer una comunicación directa a través del correo electrónico y, cuando los hayas proporcionado, WhatsApp o Instagram.',
      'El envío del formulario no implica la contratación automática de ningún servicio ni genera obligaciones de pago.',
    ],
  },

  {
    number: '03',
    title: 'Información deportiva y sensible',
    paragraphs: [
      'Las marcas deportivas y los antecedentes de entrenamiento permiten conocer tu experiencia y tu punto de partida en la disciplina seleccionada.',
      'La inclusión de estas marcas es completamente opcional.',
      'Te recomendamos evitar el envío de diagnósticos médicos, lesiones, estudios clínicos, tratamientos o cualquier otra información sensible a través de este formulario.',
    ],
  },

  {
    number: '04',
    title: 'Procesamiento de solicitudes',
    paragraphs: [
      'Este sitio utiliza Formspree como proveedor externo para gestionar el envío de las solicitudes de asesoramiento.',
      'Cuando enviás el formulario, Formspree recibe los datos proporcionados y la constancia de tu aceptación. Las solicitudes se almacenan en su plataforma y se notifican al correo electrónico del entrenador.',
      'Formspree aloja sus servicios en Estados Unidos, por lo que el envío del formulario implica una transferencia internacional de información.',
      'Si preferís realizar una consulta sin utilizar el formulario, podés comunicarte directamente mediante el correo electrónico indicado en esta página.',
    ],
  },

  {
    number: '05',
    title: 'Conservación de la información',
    paragraphs: [
      'Los datos se conservarán durante el tiempo necesario para gestionar la consulta y realizar el seguimiento correspondiente.',
      'Cuando la información deje de ser necesaria para esa finalidad, corresponderá eliminarla de los medios de almacenamiento utilizados, salvo que exista una obligación de conservación.',
      'Podés solicitar la eliminación de tus datos mediante los canales de contacto disponibles.',
    ],
  },

  {
    number: '06',
    title: 'Seguridad de los datos',
    paragraphs: [
      'La información proporcionada debe tratarse de manera confidencial y con medidas de seguridad adecuadas para evitar accesos no autorizados, pérdidas o modificaciones indebidas.',
      'Ningún sistema de transmisión o almacenamiento de información a través de Internet puede garantizar una seguridad absoluta.',
    ],
  },

  {
    number: '07',
    title: 'Derechos del usuario',
    paragraphs: [
      'De acuerdo con la Ley Argentina de Protección de Datos Personales N.º 25.326, podés solicitar el acceso, actualización, rectificación o supresión de tus datos personales.',
      'También podés retirar tu consentimiento para el tratamiento de tus datos cuando corresponda.',
      'Para ejercer estos derechos, comunicate mediante el correo electrónico indicado en esta página, identificando la solicitud que deseás realizar.',
      'Podrá solicitarse información adicional para verificar tu identidad antes de procesar el pedido.',
    ],
  },

  {
    number: '08',
    title: 'Enlaces externos',
    paragraphs: [
      'Este sitio puede incluir enlaces a plataformas externas como Instagram, WhatsApp y GitHub.',
      'Al acceder a dichas plataformas, el tratamiento de tu información estará sujeto a las políticas de privacidad y condiciones de cada servicio.',
    ],
  },

  {
    number: '09',
    title: 'Modificaciones de esta política',
    paragraphs: [
      'Esta política podrá actualizarse cuando se produzcan cambios en las funcionalidades del sitio, los servicios utilizados o la normativa aplicable.',
      'Las modificaciones serán publicadas en esta misma página.',
    ],
  },
]

export function PrivacyPage() {
  return (
    <section className="min-h-screen bg-background">

      <div className="mx-auto max-w-4xl px-6 py-14 sm:px-10 sm:py-20 lg:py-24">

        {/* Volver */}
        <Link
          to="/#trabaja-conmigo"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors duration-300 hover:text-primary"
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
          />

          Volver al formulario
        </Link>

        {/* Encabezado */}
        <header className="mt-12">

          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">

            <ShieldCheck
              size={32}
              className="text-primary"
              aria-hidden="true"
            />

          </div>

          <p className="mb-5 text-xs font-bold tracking-[0.25em] text-primary uppercase sm:text-sm">
            Pablo Sommer Coaching
          </p>

          <h1 className="font-display text-5xl leading-tight uppercase sm:text-7xl">
            Política de{' '}
            <span className="text-primary">
              privacidad
            </span>
          </h1>

          <div className="mt-6 h-1 w-16 bg-primary" />

          <p className="mt-7 max-w-3xl text-base leading-8 text-muted sm:text-lg">
            Tu privacidad es importante. En esta página
            encontrarás información sobre los datos que
            recopilamos, cómo los utilizamos y qué derechos
            tenés sobre tu información personal.
          </p>

        </header>

        {/* Responsable del tratamiento */}
        <div className="mt-12 rounded-xl border border-border bg-surface p-6 sm:p-8">

          <h2 className="font-display text-2xl uppercase sm:text-3xl">
            Responsable del{' '}
            <span className="text-primary">
              tratamiento
            </span>
          </h2>

          <div className="mt-6 space-y-4">

            <div>
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                Responsable
              </p>

              <p className="mt-1 font-semibold text-foreground">
                Pablo Sommer
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                Actividad
              </p>

              <p className="mt-1 text-foreground">
                Entrenamiento online de Powerlifting
                y Streetlifting.
              </p>
            </div>

            {address && (
              <div>
                <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                  Domicilio
                </p>

                <p className="mt-1 text-foreground">
                  {address}
                </p>
              </div>
            )}

            <div>
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                Correo electrónico
              </p>

              <a
                href={`mailto:${email}`}
                className="mt-2 inline-flex max-w-full items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover sm:text-base"
              >
                <Mail
                  size={18}
                  className="shrink-0"
                  aria-hidden="true"
                />

                <span className="break-all">
                  {email}
                </span>
              </a>
            </div>

          </div>

        </div>

        {/* Apartados de privacidad */}
        <div className="mt-14">

          {sections.map(
            ({ number, title, paragraphs }) => (
              <article
                key={number}
                className="border-t border-border py-9 sm:py-11"
              >

                <div className="flex items-start gap-4 sm:gap-6">

                  <span className="shrink-0 font-display text-2xl text-primary sm:text-3xl">
                    {number}
                  </span>

                  <div className="min-w-0 flex-1">

                    <h2 className="font-display text-2xl leading-tight uppercase sm:text-3xl">
                      {title}
                    </h2>

                    <div className="mt-5 space-y-4">

                      {paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-sm leading-7 text-muted sm:text-base sm:leading-8"
                        >
                          {paragraph}
                        </p>
                      ))}

                    </div>

                  </div>

                </div>

              </article>
            ),
          )}

        </div>

        {/* Organismo de control */}
        <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">

          <h2 className="font-display text-2xl uppercase sm:text-3xl">
            Protección de{' '}
            <span className="text-primary">
              datos personales
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
            La Agencia de Acceso a la Información Pública
            (AAIP) es el organismo de control de la Ley
            N.º 25.326 y recibe denuncias y reclamos
            relacionados con el incumplimiento de la
            normativa de protección de datos personales.
          </p>

          <div className="mt-7 flex flex-col items-start gap-5">

            <a
              href="https://www.argentina.gob.ar/aaip/datospersonales/derechos"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              Conocé tus derechos ante la AAIP

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="https://formspree.io/legal/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              Política de privacidad de Formspree

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </a>

          </div>

        </div>

        {/* Contacto */}
        <div className="mt-16 border-t border-border pt-12 text-center">

          <h2 className="font-display text-3xl uppercase sm:text-4xl">
            ¿Tenés alguna{' '}
            <span className="text-primary">
              consulta?
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            Si tenés dudas sobre el tratamiento de tus
            datos personales o querés ejercer tus derechos,
            podés comunicarte conmigo.
          </p>

          <a
            href={`mailto:${email}?subject=Consulta%20sobre%20privacidad`}
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-md bg-primary px-7 py-4 font-bold text-background transition-all duration-300 hover:bg-[#ff5963] motion-safe:hover:scale-105"
          >
            <Mail
              size={20}
              aria-hidden="true"
            />

            Contactar por correo
          </a>

        </div>

      </div>

    </section>
  )
}