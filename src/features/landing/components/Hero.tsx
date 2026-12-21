import { Link } from 'react-router'
import { ArrowRight, ChevronDown } from 'lucide-react'

import heroImage from '../../../assets/photos/pablo-barra.jpg'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[max(29rem,calc(100svh-81px))] items-center justify-center overflow-hidden bg-background text-center"
    >
      {/* Imagen principal */}
      <img
        src={heroImage}
        alt="Pablo Sommer preparándose para una sentadilla en competición"
        width={1406}
        height={938}
        fetchPriority="high"
        className="hero-photo absolute inset-0 -z-20 h-full w-full object-cover object-[48%_31%]"
      />

      {/* Degradado */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,.22),rgba(0,0,0,.12)_27%,rgba(0,0,0,.65)_58%,#090909_100%)]" />

      {/* Contenido principal */}
      <div className="hero-copy px-3 pt-[min(26svh,17rem)]">
        <h1 className="font-display text-[clamp(2.65rem,min(13vw,14svh),9rem)] leading-none uppercase drop-shadow-lg">
          Pablo <span className="text-primary">Sommer</span>
        </h1>

        <p className="mt-4 text-xs font-bold tracking-[0.13em] text-white uppercase sm:text-base sm:tracking-[0.26em]">
          Powerlifting & Streetlifting
        </p>

        <Link
          to="/#trabaja-conmigo"
          className="group mt-7 inline-flex items-center gap-5 rounded-sm bg-primary px-8 py-4 text-lg font-extrabold text-background transition-all duration-300 hover:bg-[#ff5963] hover:shadow-[0_0_35px_rgba(255,57,70,0.35)] motion-safe:hover:scale-105"
        >
          Trabajá conmigo

          <ArrowRight
            size={22}
            aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Indicador de scroll */}
      <a
        href="#sobre-mi"
        aria-label="Conocé más sobre Pablo"
        className="absolute bottom-3 p-3 text-white/75 transition-colors hover:text-primary sm:bottom-5"
      >
        <ChevronDown
          size={28}
          aria-hidden="true"
          className="motion-safe:animate-bounce"
        />
      </a>
    </section>
  )
}