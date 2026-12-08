import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { GithubStats } from './components/sections/GithubStats'
import { Hero } from './components/sections/Hero'
import { Journey } from './components/sections/Journey'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-sm bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GithubStats />
        <Journey />
        <Education />
        <Contact />
      </main>
      <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
