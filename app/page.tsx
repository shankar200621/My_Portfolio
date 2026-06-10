import { Navigation } from "@/components/portfolio/navigation"
import { HeroSection } from "@/components/portfolio/hero-section"
import { JourneySection } from "@/components/portfolio/journey-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { SkillsSection } from "@/components/portfolio/skills-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import { ScrollProgress } from "@/components/portfolio/scroll-progress"
import { PageEnter } from "@/components/portfolio/site-effects"

export default function Portfolio() {
  return (
    <PageEnter>
      <main className="relative">
        {/* Scroll progress indicator */}
        <ScrollProgress />

        {/* Background gradient */}
        <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-card/30 pointer-events-none -z-10" />

        <Navigation />
        <HeroSection />
        <JourneySection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </PageEnter>
  )
}
