import { Hero } from '../features/landing/components/Hero'
import { About } from '../features/landing/components/About'
import { Disciplines } from '../features/landing/components/Disciplines'
import { Services } from '../features/landing/components/Services'
import { FAQ } from '../features/landing/components/FAQ'
import { CoachingSection } from '../features/landing/components/CoachingSection'


export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Disciplines />
      <Services />
      <FAQ />
      <CoachingSection />
    </>
  )
}