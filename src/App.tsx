import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { AIShowcase } from './components/AIShowcase'
import { Certifications } from './components/Certifications'
import { Education } from './components/Education'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <AIShowcase />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
