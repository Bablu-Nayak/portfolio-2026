import { MotionConfig } from 'framer-motion'
import { AboutSection } from './components/AboutSection'
import { AchievementsSection } from './components/AchievementsSection'
import { ContactSection } from './components/ContactSection'
import { CustomCursor } from './components/CustomCursor'
import { ExperienceSection } from './components/ExperienceSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-noise relative min-h-screen bg-ivory text-obsidian">
        <Preloader />
        <CustomCursor />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <ExperienceSection />
          <AchievementsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
