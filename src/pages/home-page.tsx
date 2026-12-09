import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { ScrollProgress } from '@/components/scroll-progress'
import { ui } from '@/content/site'
import { AboutSection } from '@/features/about/about-section'
import { ContactSection } from '@/features/contact/contact-section'
import { SiteFooter } from '@/features/footer/site-footer'
import { HeroSection } from '@/features/hero/hero-section'
import { MomentsSection } from '@/features/moments/moments-section'
import { ProgramsSection } from '@/features/programs/programs-section'
import { ProsaCtaSection } from '@/features/prosa-cta/prosa-cta-section'
import { SiteHeader } from '@/features/site-header/site-header'
import { WhatsAppWidget } from '@/features/whatsapp-widget/whatsapp-widget'
import { useLenis } from '@/hooks/use-lenis'

export function HomePage() {
  useLenis()

  return (
    // reducedMotion="user": com prefers-reduced-motion, o Motion tira deslocamentos e escalas.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#conteudo"
          className="fixed top-3 left-3 z-(--z-float) -translate-y-24 rounded-full bg-gold px-5 py-3 font-semibold text-ink focus-visible:translate-y-0"
        >
          {ui.skipLink}
        </a>
        <ScrollProgress />
        <SiteHeader />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          <HeroSection />
          <AboutSection />
          <MomentsSection />
          <ProgramsSection />
          <ProsaCtaSection />
          <ContactSection />
        </main>
        <SiteFooter />
        <WhatsAppWidget />
      </MotionConfig>
    </LazyMotion>
  )
}
